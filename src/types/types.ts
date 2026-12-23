import type { JSONContent } from '@tiptap/vue-3'

export enum DocumentType {
  body = 'body',
  heading2 = 'heading2',
  heading3 = 'heading3',
}

export interface ContentBlock {
  type: DocumentType
  text: string
  content: JSONContent[] // Recursive definition for nested content blocks
}

export interface Citation {
  id: string
  name: string
  author?: string
  authorGivenName?: string
  authorFamilyName?: string
  authorSuffix?: string
  authors?: ApaAuthor[]
  corporateAuthor?: string
  title?: string
  year?: string
  publicationDate?: string
  month?: string
  day?: string
  publisher?: string
  containerTitle?: string
  pageNumber?: string
  pageRange?: string
  articleNumber?: string
  volume?: string
  issue?: string
  edition?: string
  editors?: string
  translator?: string
  doi?: string
  url?: string
  accessDate?: string
  websiteName?: string
  platform?: string
  mediaType?: string
  reportNumber?: string
  institution?: string
  sourceType?: string
  timestamp?: string
  type: CitationType
}

export interface ApaAuthor {
  givenName: string
  familyName: string
  suffix?: string
  isCorporate?: boolean
}

export enum CitationFormat {
  MLA = 'MLA',
  APA = 'APA',
}

export enum ApaPaperType {
  Student = 'Student',
  Professional = 'Professional',
}

export enum CitationType {
  Book = 'Book',
  Article = 'Article',
  Website = 'Website',
  Video = 'Video',
  Other = 'Other',
}

export interface DocumentItem {
  id: string
  fileTitle: string
  fileIcon: string
  citationFormat: CitationFormat
  apaPaperType: ApaPaperType
  headerName: string
  title: string
  name: string
  professor: string
  course: string
  dueDate: string
  institution: string
  courseNumber: string
  courseName: string
  instructor: string
  affiliation: string
  runningHead: string
  includeRunningHead: boolean
  includePageNumber: boolean
  content: ContentBlock[]
  citations: Citation[]
}

export enum SaveState {
  Idle = 'idle',
  Saving = 'saving',
  Saved = 'saved',
  OldSaved = 'oldSaved',
  Error = 'error',
}
