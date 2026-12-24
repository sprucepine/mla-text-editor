<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useDocumentStore } from '@/stores/documentStore'
import RenameDocumentModal from '@/components/RenameDocumentModal.vue'
import StatusLabel from '@/components/Label.vue'
import type { DropdownMenuItem } from '@nuxt/ui'
import { CitationFormat, ApaPaperType } from '@/types/types'
import { exportMlaDocumentAsPdf } from '@/utils/exportMlaDocument'

defineOptions({ name: 'AppNavbar' })

const documentStore = useDocumentStore()

const announcementKey = 'apa-announcement-dismissed'
const showAnnouncement = ref(false)
let announcementTimer: number | undefined

onMounted(() => {
  try {
    showAnnouncement.value = !localStorage.getItem(announcementKey)
  } catch {
    showAnnouncement.value = true
  }

  if (showAnnouncement.value) {
    announcementTimer = window.setTimeout(dismissAnnouncement, 15_000)
  }
})

onUnmounted(() => window.clearTimeout(announcementTimer))

function dismissAnnouncement() {
  if (!showAnnouncement.value) return
  window.clearTimeout(announcementTimer)
  showAnnouncement.value = false
  try {
    localStorage.setItem(announcementKey, 'true')
  } catch {
    // Dismiss for this visit when browser storage is unavailable.
  }
}

const isRenameModalOpen = ref(false)

watch(isRenameModalOpen, (open) => {
  if (open) dismissAnnouncement()
})

function openRenameModal() {
  if (!documentStore.activeDocument) return

  isRenameModalOpen.value = true
}

function saveTitle(title: string, icon: string, citationFormat: CitationFormat, apaPaperType: ApaPaperType) {
  if (!documentStore.activeDocument) return

  documentStore.activeDocument.fileTitle = title
  documentStore.activeDocument.fileIcon = icon || 'mdi-file-document-outline' // Default icon if not set
  documentStore.activeDocument.citationFormat = citationFormat // Default to MLA if not set
  documentStore.activeDocument.apaPaperType = apaPaperType // Default to Standard if not set
  isRenameModalOpen.value = false
}

function closeRenameModal() {
  isRenameModalOpen.value = false
}

const documentNameOptions = ref<DropdownMenuItem[][]>([
  [
    {
      label: 'Rename Document',
      icon: 'mdi-pencil-outline',
      onSelect: openRenameModal,
    },
    {
      label: 'Delete Document',
      icon: 'mdi-delete',
      onSelect: () => {
        if (documentStore.activeDocument) {
          documentStore.deleteDocument(documentStore.activeDocument.id)
        }
      },
    },
  ],
])

function exportDocumentAsPdf() {
  if (!documentStore.activeDocument) return

  exportMlaDocumentAsPdf(documentStore.activeDocument)
}
</script>

<template>
  <UHeader title="Double-Spaced Editor" toggle-side="right">
    <template #toggle>
      <UDashboardSidebarToggle
        class="lg:hidden"
        side="right"
        aria-label="Open sidebar"
        title="Open sidebar"
        icon="lucide:panel-right-open"
      />
    </template>
    <template #left>
      <a href="/" class="hidden text-xl font-bold text-highlighted md:block">Double-Spaced Editor</a>
      <UPopover
        :open="showAnnouncement"
        :content="{ onOpenAutoFocus: (event: Event) => event.preventDefault() }"
        arrow
        @update:open="dismissAnnouncement"
      >
        <template #anchor>
          <span class="ml-4 inline-flex">
            <UModal
              v-model:open="isRenameModalOpen"
              title="Edit Document Details"
            >
              <UButton variant="ghost" size="sm" color="neutral" title="Edit Document Details">
                <iconify-icon
                  :icon="documentStore.activeDocument?.fileIcon || 'mdi-file-document-outline'"
                />
                <span class="ml-2">{{
                  documentStore.activeDocument?.fileTitle || 'Untitled Document'
                }}</span>
                <iconify-icon icon="mdi-pencil-outline" class="ml-1" />
              </UButton>
              <template #body>
                <RenameDocumentModal
                  :initial-citation-format="documentStore.activeDocument?.citationFormat ?? CitationFormat.MLA"
                  :initial-apa-paper-type="documentStore.activeDocument?.apaPaperType ?? ApaPaperType.Student"
                  :initial-title="documentStore.activeDocument?.fileTitle || 'Untitled Document'"
                  :initial-icon="
                    documentStore.activeDocument?.fileIcon || 'mdi-file-document-outline'
                  "
                  @save="saveTitle"
                  @close="closeRenameModal"
                />
              </template>
            </UModal>
          </span>
        </template>
        <template #content>
          <div class="p-3 text-sm">
            <p class="font-medium text-highlighted">APA is now available</p>
            <p class="text-muted">Click the document title to switch to APA.</p>
          </div>
        </template>
      </UPopover>
      <div v-if="documentStore.activeDocument" class="flex items-center">
        <div v-if="documentStore.saveState === 'saved'">
          <UTooltip :text="'All changes saved'" :content="{ side: 'bottom' }" arrow>
            <StatusLabel :text="'Saved'" :icon="'mdi-check-circle-outline'" />
          </UTooltip>
        </div>
        <div v-else-if="documentStore.saveState === 'error'">
          <UTooltip :text="'Error saving changes'" :content="{ side: 'bottom' }" arrow>
            <StatusLabel
              :text="'Error saving changes'"
              :icon="'mdi-alert-circle-outline'"
              tone="error"
            />
          </UTooltip>
        </div>
        <div v-else>
          <UTooltip :text="'Saving changes...'" :content="{ side: 'bottom' }" arrow>
            <StatusLabel :text="'Saving...'" :icon="'mdi-progress-clock'" tone="info" />
          </UTooltip>
        </div>
      </div>
    </template>
    <template #right>
      <!-- <button class="btn btn-sm btn-outline btn-primary" @click="exportDocument" title="Export MLA as HTML">
        <iconify-icon icon="mdi-download" />
        HTML
      </button> -->
      <UButton
        icon="mdi-file-pdf-box"
        label="Export to PDF"
        @click="exportDocumentAsPdf"
        :title="`Export ${documentStore.activeDocument?.citationFormat || 'MLA'} as PDF`"
      />
    </template>
  </UHeader>
</template>

<style scoped></style>
