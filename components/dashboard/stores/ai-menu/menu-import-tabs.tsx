'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  FileText,
  ImageIcon,
  Loader2,
  RefreshCw,
  Sparkles,
  Trash2,
  Upload,
  UploadCloud,
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from '@/components/ui/toast';
import useImports from '@/hooks/use-imports';
import { cn } from '@/lib/utils';
import { ImportedProductFormItem } from '@/types/product';
import ManualPromptCard from './manual-prompt-card';

interface MenuImportTabsProps {
  onImportProducts: (products: ImportedProductFormItem[]) => void;
}

const MAX_FILE_SIZE = 10 * 1024 * 1024;

function createEmptyProductId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function parseManualMenuText(text: string): ImportedProductFormItem[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line): ImportedProductFormItem | null => {
      // Format 1: Product Name | Small:100, Medium:140, Large:180
      const pipeIndex = line.indexOf('|');
      if (pipeIndex !== -1) {
        const name = line.slice(0, pipeIndex).trim();
        const variantsPart = line.slice(pipeIndex + 1).trim();

        const variants = variantsPart
          .split(',')
          .map((segment) => {
            const colonIndex = segment.lastIndexOf(':');
            if (colonIndex === -1) return null;
            const value = segment.slice(0, colonIndex).trim();
            const rawPrice = segment.slice(colonIndex + 1).trim();
            const numPrice = Number(rawPrice);
            if (!value || rawPrice === '' || Number.isNaN(numPrice)) return null;
            return { value, price: String(numPrice) };
          })
          .filter((v): v is { value: string; price: string } => v !== null);

        if (name && variants.length > 1) {
          return {
            id: createEmptyProductId(),
            name,
            storeCategoryId: '',
            image: '',
            image_id: '',
            hasVariants: true,
            price: '',
            attributeId: '',
            variants,
          };
        }

        if (name && variants.length === 1) {
          return {
            id: createEmptyProductId(),
            name,
            storeCategoryId: '',
            image: '',
            image_id: '',
            hasVariants: false,
            price: variants[0].price,
            attributeId: '',
            variants: [{ value: '', price: '' }],
          };
        }
      }

      // Format 2: Product Name - 120
      const match = line.match(/^(.*?)\s*[-–]\s*(\d+(?:\.\d+)?)$/);
      if (match) {
        return {
          id: createEmptyProductId(),
          name: match[1].trim(),
          storeCategoryId: '',
          image: '',
          image_id: '',
          hasVariants: false,
          price: match[2],
          attributeId: '',
          variants: [{ value: '', price: '' }],
        };
      }

      // Format 3: Product Name (no price)
      return {
        id: createEmptyProductId(),
        name: line,
        storeCategoryId: '',
        image: '',
        image_id: '',
        hasVariants: false,
        price: '',
        attributeId: '',
        variants: [{ value: '', price: '' }],
      };
    })
    .filter((item): item is ImportedProductFormItem => Boolean(item && item.name.length > 0));
}

async function fetchSuggestedImage(query: string): Promise<string> {
  try {
    const res = await fetch(`/api/menu/suggest-image?q=${encodeURIComponent(query)}`);
    if (!res.ok) return '';
    const data = await res.json();
    return typeof data?.imageUrl === 'string' ? data.imageUrl : '';
  } catch {
    return '';
  }
}

export default function MenuImportTabs({ onImportProducts }: MenuImportTabsProps) {
  const { tStores } = useImports();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [image, setImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [manualText, setManualText] = useState('');
  const [loading, setLoading] = useState(false);
  const [manualLoading, setManualLoading] = useState(false);

  useEffect(() => {
    if (!image) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(image);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);

  const handleSelectFile = (file: File | null) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.add({
        title: tStores('aiMenu.upload.invalidType'),
        type: 'error',
      });
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      toast.add({
        title: tStores('aiMenu.upload.tooLarge'),
        type: 'error',
      });
      return;
    }

    setImage(file);
  };

  const handleClearImage = () => {
    setImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0] ?? null;
    handleSelectFile(file);
  };

  const extractMenu = async () => {
    if (!image) return;

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('image', image);

      const response = await fetch('/api/menu/extract', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || result.error || tStores('aiMenu.upload.extractError'));
      }

      const mapped: ImportedProductFormItem[] = (result.data ?? []).map(
        (item: {
          name?: string;
          price?: number | null;
          variants?: { value: string; price: number }[];
          imageUrl?: string | null;
          categoryId?: number | null;
        }) => {
          const rawVariants = Array.isArray(item.variants) ? item.variants : [];
          const hasVariants = rawVariants.length > 1;
          const resolvedSinglePrice =
            rawVariants.length === 1
              ? String(rawVariants[0].price)
              : item.price !== null && item.price !== undefined
                ? String(item.price)
                : '';

          return {
            id: createEmptyProductId(),
            name: String(item.name ?? ''),
            storeCategoryId: item.categoryId ? String(item.categoryId) : '',
            image: item.imageUrl ?? '',
            image_id: '',
            hasVariants,
            price: !hasVariants ? resolvedSinglePrice : '',
            attributeId: '',
            variants: hasVariants
              ? rawVariants.map((v) => ({
                  value: String(v.value),
                  price: String(v.price),
                }))
              : [{ value: '', price: '' }],
          };
        }
      );

      if (!mapped.length) {
        toast.add({
          title: tStores('aiMenu.upload.noProductsFound'),
          type: 'error',
        });
        return;
      }

      onImportProducts(mapped);
      toast.add({
        title: tStores('aiMenu.upload.extractedSuccess', { count: mapped.length }),
        type: 'success',
      });
    } catch (error) {
      toast.add({
        title: error instanceof Error ? error.message : tStores('aiMenu.upload.extractError'),
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleManualImport = async () => {
    const parsed = parseManualMenuText(manualText);

    if (!parsed.length) {
      toast.add({
        title: tStores('aiMenu.manual.emptyError'),
        type: 'error',
      });
      return;
    }

    setManualLoading(true);
    try {
      const withSuggestedImages = await Promise.all(
        parsed.map(async (item) => ({
          ...item,
          image: await fetchSuggestedImage(item.name),
        }))
      );

      onImportProducts(withSuggestedImages);
      toast.add({
        title: tStores('aiMenu.manual.importedSuccess', { count: withSuggestedImages.length }),
        type: 'success',
      });
    } finally {
      setManualLoading(false);
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardContent className="pt-6">
        <Tabs defaultValue="image" className="w-full">
          <TabsList className="mb-5 grid w-full grid-cols-2">
            <TabsTrigger value="image" className="gap-2">
              <ImageIcon className="size-4" />
              {tStores('aiMenu.tabs.image')}
            </TabsTrigger>
            <TabsTrigger value="manual" className="gap-2">
              <FileText className="size-4" />
              {tStores('aiMenu.tabs.manual')}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="image" className="space-y-4">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleSelectFile(e.target.files?.[0] ?? null)}
            />

            {!image ? (
              <div
                role="button"
                tabIndex={0}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={cn(
                  'group flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition-all',
                  isDragging
                    ? 'border-primary bg-primary/5 scale-[0.99]'
                    : 'border-muted-foreground/25 hover:border-primary/60 hover:bg-muted/40'
                )}
              >
                <div className="bg-primary/10 text-primary mb-3 flex size-12 items-center justify-center rounded-full transition-transform group-hover:scale-105">
                  <UploadCloud className="size-6" />
                </div>
                <p className="text-sm font-semibold">{tStores('aiMenu.upload.dropTitle')}</p>
                <p className="text-muted-foreground mt-1 text-xs">
                  {tStores('aiMenu.upload.dropSubtitle')}
                </p>
                <span className="bg-muted text-muted-foreground mt-3 rounded-full px-3 py-1 text-[11px] font-medium">
                  {tStores('aiMenu.upload.formatsHint')}
                </span>
              </div>
            ) : (
              <div className="bg-muted/30 flex flex-col gap-4 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  {previewUrl && (
                    <img
                      src={previewUrl}
                      alt={image.name}
                      className="size-20 shrink-0 rounded-lg border object-cover shadow-sm"
                    />
                  )}
                  <div className="min-w-0 space-y-1">
                    <p className="truncate text-sm font-semibold">{image.name}</p>
                    <p className="text-muted-foreground text-xs">{formatFileSize(image.size)}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={loading}
                  >
                    <RefreshCw className="me-1.5 size-3.5" />
                    {tStores('aiMenu.upload.replace')}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleClearImage}
                    disabled={loading}
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="me-1.5 size-3.5" />
                    {tStores('aiMenu.upload.remove')}
                  </Button>
                </div>
              </div>
            )}

            <div className="flex justify-end">
              <Button
                type="button"
                onClick={extractMenu}
                disabled={!image || loading}
                className="w-full sm:w-auto"
              >
                {loading ? (
                  <>
                    <Loader2 className="me-2 size-4 animate-spin" />
                    {tStores('aiMenu.upload.extracting')}
                  </>
                ) : (
                  <>
                    <Sparkles className="me-2 size-4" />
                    {tStores('aiMenu.upload.extractButton')}
                  </>
                )}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="manual" className="space-y-4">
            <ManualPromptCard />

            <Textarea
              placeholder={tStores('aiMenu.manual.placeholder')}
              value={manualText}
              onChange={(e) => setManualText(e.target.value)}
              rows={7}
              className="font-mono text-sm"
            />

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-muted-foreground text-xs">{tStores('aiMenu.manual.hint')}</p>

              <Button
                type="button"
                onClick={handleManualImport}
                disabled={!manualText.trim() || manualLoading}
              >
                {manualLoading ? (
                  <Loader2 className="me-2 size-4 animate-spin" />
                ) : (
                  <Upload className="me-2 size-4" />
                )}
                {tStores('aiMenu.manual.importButton')}
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
