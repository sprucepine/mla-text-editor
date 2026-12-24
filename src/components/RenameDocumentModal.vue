<script setup lang="ts">
import { ref, computed } from 'vue'
import ModalView from '@/components/ModalView.vue'
import { useDocumentStore } from '@/stores/documentStore'
import Label from './Label.vue';
import { CitationFormat, ApaPaperType } from '@/types/types'

// Make sure to import your Icon component if not globally registered
// import { Icon } from '@iconify/vue'

defineOptions({ name: 'RenameDocumentModal' })

const props = defineProps<{
  initialTitle: string
  initialIcon: string
  initialCitationFormat: CitationFormat
  initialApaPaperType: ApaPaperType
}>()

const emit = defineEmits<{
  save: [title: string, icon: string, citationFormat: CitationFormat, apaPaperType: ApaPaperType]
  close: []
}>()

const draftTitle = ref(props.initialTitle || 'Untitled Document')
const draftIcon = ref(props.initialIcon || 'lucide:file-text')
const draftCitationFormat = ref(props.initialCitationFormat)
const draftApaPaperType = ref(props.initialApaPaperType)

const documentStore = useDocumentStore()
const documentList = computed(() => Object.values(documentStore.documents))

function switchToDocument(id: string) {
  const selected = documentStore.selectDocument(id)
  if (!selected) return
  emit('close')
}

function makeNewDocument() {
  documentStore.createNewDocument()
  emit('close')
}

function removeDocument(id: string) {
  const deleted = documentStore.deleteDocument(id)
  if (!deleted) return

  if (!documentStore.activeDocumentId) {
    documentStore.createNewDocument()
  }
  emit('close')
}

// School-focused Iconify identifiers (using Lucide/Mdi sets for consistency)
const schoolIcons = [
  'lucide:file-text',
  'lucide:book-open',
  'lucide:graduation-cap',
  'lucide:calculator',
  'lucide:pencil',
  'lucide:compass',
  'lucide:flask-conical',
  'lucide:globe',
  'lucide:music',
  'lucide:clapperboard',
  'lucide:brain',
  'lucide:calendar',
]

function selectIcon(iconName: string) {
  draftIcon.value = iconName
}

function closeDialog() {
  emit('close')
}

function saveDialog() {
  emit('save', draftTitle.value.trim() || 'Untitled Document', draftIcon.value, draftCitationFormat.value, draftApaPaperType.value)
  emit('close')
}
</script>

<template>
    <!-- Switch to another document -->
    <h3 class="text-lg font-semibold">Change file title</h3>
    <p class="mt-2 text-sm text-base-content/70">
      This title appears in the document header and app shell.
    </p>
            <p class="pb-4">
              Choose the paper format. APA and MLA use different headings, title pages, in-text
              citations, and reference formatting.
            </p>
            <div class="grid gap-4 md:grid-cols-2">
              <label class="floating-label">
                <span class="label-text">Citation format</span>
                <USelect
                  v-model="draftCitationFormat"
                  :items="Object.values(CitationFormat)"
                  class="w-full"
                />
              </label>
              <label v-if="draftCitationFormat === CitationFormat.APA" class="floating-label">
                <span class="label-text">APA paper type</span>
                <USelect
                  v-model="draftApaPaperType"
                  :items="Object.values(ApaPaperType)"
                  class="w-full"
                />
              </label>
            </div>

    <label class="floating-label mt-4">
      <span class="label-text">File title</span>
      <UInput
        v-model="draftTitle"
        type="text"
        placeholder="Untitled Document"
        class="w-full"
        @keydown.enter.prevent="saveDialog"
      />
    </label>

    <label class="floating-label mt-4">
      <span class="label-text">File icon identifier</span>
      <UInput
        v-model="draftIcon"
        type="text"
        placeholder="lucide:file-text"
        class="w-full"
        @keydown.enter.prevent="saveDialog"
      />
    </label>

    <div class="mt-4">
      <span class="text-xs font-medium text-base-content/60 block mb-2"
        >Quick Select School Icon:</span
      >
      <div class="grid grid-cols-6 gap-2 p-2 bg-base-200 rounded-lg">
        <button
          v-for="icon in schoolIcons"
          :key="icon"
          type="button"
          class="btn btn-square btn-sm btn-ghost flex items-center justify-center transition-all"
          :class="{ 'btn-active btn-primary text-primary-content': draftIcon === icon }"
          @click="selectIcon(icon)"
        >
          <iconify-icon :icon="icon" class="w-5 h-5 flex items-center justify-center" />
        </button>
      </div>
      <p class="text-xs text-base-content/60 mt-2">
        Looking for more icons? You can visit
        <a href="https://icon-sets.iconify.design/" target="_blank" class="link link-primary"
          >Iconify</a
        >
        to find more icons.
      </p>
    </div>

    <div class="modal-action">
      <UButton @click="saveDialog">Save</UButton>
    </div>
</template>

<style scoped></style>
