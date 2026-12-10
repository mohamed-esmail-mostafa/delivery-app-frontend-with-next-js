"use client"

import { useState } from "react"
import {
  AlertCircle,
  Loader2,
  RefreshCw,
  Save,
  Settings as SettingsIcon,
} from "lucide-react"

import { SettingsBrandingSection } from "@/components/dashboard/settings/settings-branding-section"
import { SettingsContactSection } from "@/components/dashboard/settings/settings-contact-section"
import { SettingsGeneralSection } from "@/components/dashboard/settings/settings-general-section"
import { SettingsOperationsSection } from "@/components/dashboard/settings/settings-operations-section"
import { SettingsSaveBar } from "@/components/dashboard/settings/settings-save-bar"
import { SettingsSkeleton } from "@/components/dashboard/settings/settings-skeleton"
import { SettingsSummaryCard } from "@/components/dashboard/settings/settings-summary-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import PageHeader from "@/components/ui/page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import useSettings from "@/hooks/settings/use-settings"
import useImports from "@/hooks/use-imports"

type SettingsTab = "all" | "general" | "contact" | "operations"

export default function SettingsPageContent() {
  const { tSettings } = useImports()
  const [activeTab, setActiveTab] = useState<SettingsTab>("all")

  const {
    settings,
    isLoading,
    isError,
    refetch,
    formik,
    isSaving,
    isUploadingMedia,
    setFieldUploading,
    getFieldError,
    handleDiscard,
    handleFormSubmit,
  } = useSettings()

  if (isLoading) {
    return <SettingsSkeleton />
  }

  if (isError) {
    return (
      <Card className="mx-auto max-w-lg border-destructive/40">
        <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
          <div className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <AlertCircle className="size-6" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-foreground">
              {tSettings("page.loadErrorTitle")}
            </h2>
            <p className="text-sm text-muted-foreground">
              {tSettings("page.loadErrorDescription")}
            </p>
          </div>
          <Button type="button" onClick={() => void refetch()} className="gap-2">
            <RefreshCw className="size-4" aria-hidden="true" />
            <span>{tSettings("page.retry")}</span>
          </Button>
        </CardContent>
      </Card>
    )
  }

  const showGeneralAndBranding =
    activeTab === "all" || activeTab === "general"
  const showContact = activeTab === "all" || activeTab === "contact"
  const showOperations = activeTab === "all" || activeTab === "operations"

  return (
    <form
      onSubmit={handleFormSubmit}
      noValidate
      aria-label={tSettings("page.title")}
      className="grid gap-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          icon={
            <SettingsIcon
              className="size-5 text-primary-foreground"
              aria-hidden="true"
            />
          }
          title={tSettings("page.title")}
          subtitle={tSettings("page.subtitle")}
        />

        <div className="flex shrink-0 items-center gap-2">
          <Button
            type="submit"
            disabled={isSaving || isUploadingMedia}
            className="h-9 gap-2 px-4"
          >
            {isSaving ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <Save className="size-4" aria-hidden="true" />
            )}
            <span>
              {isSaving
                ? tSettings("page.saving")
                : tSettings("page.saveChanges")}
            </span>
          </Button>
        </div>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(value) => setActiveTab(value as SettingsTab)}
        className="gap-6"
      >
        <TabsList className="h-auto w-full flex-wrap justify-start gap-1 p-1 sm:w-fit">
          <TabsTrigger value="all" className="px-3 py-1.5 text-xs sm:text-sm">
            {tSettings("tabs.all")}
          </TabsTrigger>
          <TabsTrigger
            value="general"
            className="px-3 py-1.5 text-xs sm:text-sm"
          >
            {tSettings("tabs.general")}
          </TabsTrigger>
          <TabsTrigger
            value="contact"
            className="px-3 py-1.5 text-xs sm:text-sm"
          >
            {tSettings("tabs.contact")}
          </TabsTrigger>
          <TabsTrigger
            value="operations"
            className="px-3 py-1.5 text-xs sm:text-sm"
          >
            {tSettings("tabs.operations")}
          </TabsTrigger>
        </TabsList>

        <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
          <TabsContent value={activeTab} className="mt-0 grid gap-6">
            {showGeneralAndBranding && (
              <>
                <SettingsGeneralSection
                  formik={formik}
                  getFieldError={getFieldError}
                />
                <SettingsBrandingSection
                  formik={formik}
                  onUploadingChange={setFieldUploading}
                  disabled={isSaving}
                />
              </>
            )}

            {showContact && (
              <SettingsContactSection
                formik={formik}
                getFieldError={getFieldError}
              />
            )}

            {showOperations && (
              <SettingsOperationsSection
                formik={formik}
                getFieldError={getFieldError}
              />
            )}
          </TabsContent>

          <SettingsSummaryCard
            values={formik.values}
            settings={settings}
            isDirty={formik.dirty}
          />
        </div>
      </Tabs>

      <SettingsSaveBar
        isDirty={formik.dirty}
        isSaving={isSaving}
        isUploadingMedia={isUploadingMedia}
        onDiscard={handleDiscard}
      />
    </form>
  )
}
