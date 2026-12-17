'use client';

import React, { useState } from 'react';
import { Check, Copy, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/components/ui/toast';
import useImports from '@/hooks/use-imports';

export const MENU_EXTRACTION_PROMPT = `Extract all menu items and prices from this menu image/text and return ONLY plain lines using this exact format (no numbering, no bullet points, no markdown, no extra text):

1) For items with a single price:
Product Name - Price

2) For items with multiple sizes/options/prices:
Product Name | Option1:Price1, Option2:Price2, Option3:Price3

3) If an item has no price:
Product Name

Examples:
Cheese Burger - 120
Margherita Pizza | Small:100, Medium:140, Large:180
French Fries - 50

Rules:
- Keep product names in their original language.
- Use numbers only for prices (no currency symbols).
- One product per line.`;

export default function ManualPromptCard() {
  const { tStores } = useImports();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(MENU_EXTRACTION_PROMPT);
      setCopied(true);
      toast.add({
        title: tStores('aiMenu.prompt.copySuccess'),
        type: 'success',
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.add({
        title: tStores('aiMenu.prompt.copyError'),
        type: 'error',
      });
    }
  };

  return (
    <Card className="bg-muted/30 border-dashed">
      <CardHeader className="flex flex-row items-start justify-between gap-4 pb-3">
        <div className="space-y-1">
          <CardTitle className="flex items-center gap-2 text-sm font-semibold">
            <Sparkles className="text-primary size-4" />
            {tStores('aiMenu.prompt.title')}
          </CardTitle>
          <CardDescription className="text-xs">
            {tStores('aiMenu.prompt.description')}
          </CardDescription>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleCopy}
          className="shrink-0"
        >
          {copied ? (
            <>
              <Check className="me-1.5 size-3.5 text-emerald-500" />
              {tStores('aiMenu.prompt.copied')}
            </>
          ) : (
            <>
              <Copy className="me-1.5 size-3.5" />
              {tStores('aiMenu.prompt.copy')}
            </>
          )}
        </Button>
      </CardHeader>

      <CardContent>
        <pre
          dir="ltr"
          className="bg-background max-h-40 overflow-y-auto rounded-md border p-3 text-left font-mono text-xs leading-relaxed whitespace-pre-wrap"
        >
          {MENU_EXTRACTION_PROMPT}
        </pre>
      </CardContent>
    </Card>
  );
}
