import { CitationType } from '@/types/types'
import type { Citation } from '@/types/types'
import { Cite, plugins } from '@citation-js/core'
import '@citation-js/plugin-csl'
import mlaStyle from '@/styles/modern-language-association.csl?raw'

const cslConfig = plugins.config.get('@csl')
cslConfig.styles.add('mla', mlaStyle)

export interface CitationFieldDefinition {
  key:
    | 'author'
    | 'authorGivenName'
    | 'authorFamilyName'
    | 'authorSuffix'
    | 'corporateAuthor'
    | 'title'
    | 'year'
    | 'publicationDate'
    | 'month'
    | 'day'
    | 'publisher'
    | 'containerTitle'
    | 'url'
    | 'pageNumber'
    | 'pageRange'
    | 'articleNumber'
    | 'volume'
    | 'issue'
    | 'edition'
    | 'editors'
    | 'translator'
    | 'doi'
    | 'accessDate'
    | 'websiteName'
    | 'platform'
    | 'mediaType'
    | 'reportNumber'
    | 'institution'
    | 'sourceType'
    | 'timestamp'
  label: string
  placeholder: string
}

const fieldMap: Record<CitationType, CitationFieldDefinition[]> = {
  [CitationType.Book]: [
    { key: 'author', label: 'Author', placeholder: 'Author' },
    { key: 'title', label: 'Book Title', placeholder: 'Book title' },
    { key: 'publisher', label: 'Publisher', placeholder: 'Publisher' },
    { key: 'year', label: 'Year', placeholder: 'Year' },
  ],
  [CitationType.Article]: [
    { key: 'author', label: 'Author', placeholder: 'Author' },
    { key: 'title', label: 'Article Title', placeholder: 'Article title' },
    { key: 'containerTitle', label: 'Container Title', placeholder: 'Journal or website title' },
    { key: 'year', label: 'Year', placeholder: 'Year' },
    { key: 'pageNumber', label: 'Page Number(s)', placeholder: 'Page number(s)' },
  ],
  [CitationType.Website]: [
    { key: 'author', label: 'Author', placeholder: 'Author' },
    { key: 'title', label: 'Page Title', placeholder: 'Page title' },
    { key: 'publisher', label: 'Website Name', placeholder: 'Website name' },
    { key: 'year', label: 'Year', placeholder: 'Year' },
    { key: 'url', label: 'URL', placeholder: 'https://' },
  ],
  [CitationType.Video]: [
    { key: 'author', label: 'Creator', placeholder: 'Creator or channel' },
    { key: 'title', label: 'Title', placeholder: 'Title' },
    { key: 'publisher', label: 'Publisher', placeholder: 'Platform or publisher' },
    { key: 'year', label: 'Year', placeholder: 'Year' },
    { key: 'url', label: 'URL', placeholder: 'https://' },
  ],
  [CitationType.Other]: [
    { key: 'author', label: 'Author', placeholder: 'Author' },
    { key: 'title', label: 'Title', placeholder: 'Title' },
    { key: 'publisher', label: 'Publisher', placeholder: 'Publisher' },
    { key: 'year', label: 'Year', placeholder: 'Year' },
  ],
}

export function getRequiredMlaFields(type: Citation['type']): CitationFieldDefinition[] {
  return fieldMap[type] ?? fieldMap[CitationType.Other]
}

export function getRequiredApaFields(type: Citation['type']): CitationFieldDefinition[] {
  const sharedAuthorFields: CitationFieldDefinition[] = [
    { key: 'authorGivenName', label: 'Author given name', placeholder: 'Given name' },
    { key: 'authorFamilyName', label: 'Author family name', placeholder: 'Family name' },
    { key: 'authorSuffix', label: 'Suffix', placeholder: 'e.g., Jr. or III' },
    { key: 'corporateAuthor', label: 'Corporate author', placeholder: 'Organization name' },
  ]

  switch (type) {
    case CitationType.Book:
      return [
        ...sharedAuthorFields,
        { key: 'year', label: 'Year', placeholder: '2024' },
        { key: 'title', label: 'Book title', placeholder: 'Book title' },
        { key: 'edition', label: 'Edition', placeholder: '3rd ed.' },
        { key: 'editors', label: 'Editor(s)', placeholder: 'Editor(s)' },
        { key: 'translator', label: 'Translator(s)', placeholder: 'Translator(s)' },
        { key: 'publisher', label: 'Publisher', placeholder: 'Publisher' },
        { key: 'doi', label: 'DOI', placeholder: 'https://doi.org/...' },
        { key: 'url', label: 'URL', placeholder: 'https://' },
      ]
    case CitationType.Article:
      return [
        ...sharedAuthorFields,
        { key: 'year', label: 'Year', placeholder: '2024' },
        { key: 'title', label: 'Article title', placeholder: 'Article title' },
        { key: 'containerTitle', label: 'Journal or newspaper title', placeholder: 'Periodical title' },
        { key: 'volume', label: 'Volume', placeholder: 'Volume number' },
        { key: 'issue', label: 'Issue', placeholder: 'Issue number' },
        { key: 'pageRange', label: 'Page range', placeholder: '1-15' },
        { key: 'articleNumber', label: 'Article number', placeholder: 'Article number' },
        { key: 'pageNumber', label: 'In-text page or locator', placeholder: '18' },
        { key: 'doi', label: 'DOI', placeholder: 'https://doi.org/...' },
        { key: 'url', label: 'URL', placeholder: 'https://' },
      ]
    case CitationType.Website:
      return [
        ...sharedAuthorFields,
        { key: 'publicationDate', label: 'Publication date', placeholder: '2024, January 15' },
        { key: 'title', label: 'Page title', placeholder: 'Page title' },
        { key: 'websiteName', label: 'Website name', placeholder: 'Website name' },
        { key: 'publisher', label: 'Publisher', placeholder: 'Publisher or organization' },
        { key: 'url', label: 'URL', placeholder: 'https://' },
        { key: 'accessDate', label: 'Access date', placeholder: 'January 15, 2024' },
      ]
    case CitationType.Video:
      return [
        ...sharedAuthorFields,
        { key: 'publicationDate', label: 'Upload date', placeholder: '2024, January 15' },
        { key: 'title', label: 'Video title', placeholder: 'Video title' },
        { key: 'mediaType', label: 'Media type', placeholder: 'Video' },
        { key: 'platform', label: 'Platform', placeholder: 'YouTube or Vimeo' },
        { key: 'publisher', label: 'Publisher', placeholder: 'Channel or organization' },
        { key: 'url', label: 'URL', placeholder: 'https://' },
        { key: 'timestamp', label: 'Timestamp', placeholder: '00:01:30' },
      ]
    case CitationType.Other:
    default:
      return [
        ...sharedAuthorFields,
        { key: 'year', label: 'Year', placeholder: '2024' },
        { key: 'title', label: 'Title', placeholder: 'Title' },
        { key: 'sourceType', label: 'Source type', placeholder: 'Report, thesis, or dissertation' },
        { key: 'institution', label: 'Institution or publisher', placeholder: 'Institution' },
        { key: 'reportNumber', label: 'Report or catalog number', placeholder: 'Report number' },
        { key: 'doi', label: 'DOI', placeholder: 'https://doi.org/...' },
        { key: 'url', label: 'URL', placeholder: 'https://' },
      ]
  }
}

type CslPerson = { family?: string; given?: string; suffix?: string; literal?: string }
type CslItem = Record<string, unknown> & {
  id: string
  type: string
  title?: string
  author?: CslPerson[]
  issued?: { 'date-parts': number[][] } | { literal: string }
}

function parsePerson(value: string): CslPerson[] {
  const trimmed = value.trim()
  if (!trimmed) {
    return []
  }

  return trimmed.split(/\s*(?:;|&)\s*/).filter(Boolean).map((person) => {
    if (person.includes(',')) {
      const [family, givenParts] = person.split(',', 2)
      const givenAndSuffix = givenParts?.trim().split(/\s+(?=[A-Z][a-z]*\.?$)/) ?? []
      return {
        family: family?.trim(),
        given: givenAndSuffix[0]?.trim(),
        suffix: givenAndSuffix.slice(1).join(' ').trim() || undefined,
      }
    }

    const parts = person.split(/\s+/).filter(Boolean)
    if (parts.length === 1) {
      return { literal: person }
    }
    return { family: parts.pop(), given: parts.join(' ') }
  })
}

function parseDate(value?: string): { 'date-parts': number[][] } | { literal: string } | undefined {
  const trimmed = value?.trim()
  if (!trimmed) {
    return undefined
  }

  const yearMatch = trimmed.match(/\b(\d{4})\b/)
  if (!yearMatch) {
    return { literal: trimmed }
  }

  const months: Record<string, number> = {
    january: 1, february: 2, march: 3, april: 4, may: 5, june: 6,
    july: 7, august: 8, september: 9, october: 10, november: 11, december: 12,
  }
  const monthMatch = trimmed.match(/(January|February|March|April|May|June|July|August|September|October|November|December)\b/i)
  const dayMatch = trimmed.match(/\b(\d{1,2})(?:st|nd|rd|th)?\b/)
  const year = Number(yearMatch[1])
  const month = monthMatch ? months[monthMatch[1]!.toLowerCase()] : undefined
  const day = dayMatch ? Number(dayMatch[1]) : undefined

  if (month && day) return { 'date-parts': [[year, month, day]] }
  if (month) return { 'date-parts': [[year, month]] }
  return { 'date-parts': [[year]] }
}

function getCslAuthors(citation: Partial<Citation>): CslPerson[] {
  if (citation.corporateAuthor?.trim()) {
    return [{ literal: citation.corporateAuthor.trim() }]
  }
  if (citation.authorFamilyName?.trim()) {
    return [{
      family: citation.authorFamilyName.trim(),
      given: citation.authorGivenName?.trim(),
      suffix: citation.authorSuffix?.trim(),
    }]
  }
  if (citation.authors?.length) {
    return citation.authors.map((author) =>
      author.isCorporate
        ? { literal: author.familyName }
        : {
            family: author.familyName,
            given: author.givenName,
            suffix: author.suffix,
          },
    )
  }
  return parsePerson(citation.author?.trim() || '')
}

function toCslItem(citation: Partial<Citation> & Pick<Citation, 'type' | 'id'>): CslItem {
  const typeMap: Record<CitationType, string> = {
    [CitationType.Book]: 'book',
    [CitationType.Article]: 'article-journal',
    [CitationType.Website]: 'webpage',
    [CitationType.Video]: 'motion_picture',
    [CitationType.Other]: 'report',
  }
  const author = getCslAuthors(citation)
  const publicationDate = citation.publicationDate?.trim()
  const issued = parseDate(publicationDate || citation.year)
  const doi = citation.doi?.trim()
  const item: CslItem = {
    id: citation.id,
    type: typeMap[citation.type] ?? 'document',
    title: citation.title?.trim() || citation.name?.trim() || undefined,
    author: author.length > 0 ? author : undefined,
  }

  if (issued) item.issued = issued
  if (citation.publisher?.trim()) item.publisher = citation.publisher.trim()
  if (citation.containerTitle?.trim()) item['container-title'] = citation.containerTitle.trim()
  if (citation.websiteName?.trim()) item['container-title'] = citation.websiteName.trim()
  if (citation.volume?.trim()) item.volume = citation.volume.trim()
  if (citation.issue?.trim()) item.issue = citation.issue.trim()
  if (citation.pageRange?.trim()) item.page = citation.pageRange.trim()
  if (citation.pageNumber?.trim() && !citation.pageRange?.trim()) item.page = citation.pageNumber.trim()
  if (citation.articleNumber?.trim()) item['article-number'] = citation.articleNumber.trim()
  if (citation.edition?.trim()) item.edition = citation.edition.trim()
  if (citation.url?.trim()) item.URL = citation.url.trim()
  if (doi) item.DOI = doi.replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, '')
  if (citation.accessDate?.trim()) item.accessed = parseDate(citation.accessDate)
  if (citation.editors?.trim()) item.editor = parsePerson(citation.editors)
  if (citation.translator?.trim()) item.translator = parsePerson(citation.translator)
  if (citation.reportNumber?.trim()) item.number = citation.reportNumber.trim()
  if (citation.institution?.trim()) item.publisher = citation.institution.trim()
  if (citation.platform?.trim()) item['publisher-place'] = citation.platform.trim()
  if (citation.sourceType?.trim()) item.genre = citation.sourceType.trim()

  return item
}

function formatCslCitation(
  citation: Partial<Citation> & Pick<Citation, 'type' | 'id'>,
  style: 'apa' | 'mla',
): string {
  const item = toCslItem(citation)
  const cite = new Cite([item])

  const entry = cite.format('bibliography', {
    style,
    lang: 'en-US',
    format: 'text',
    entry: citation.id,
  })

  return entry
    .replace(/^<div[^>]*>/, '')
    .replace(/<\/div>\s*$/, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\n/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim()
}

export function buildMlaCitation(citation: Partial<Citation> & Pick<Citation, 'type'>): string {
  if (!citation.id) {
    return ''
  }
  return formatCslCitation(citation as Partial<Citation> & Pick<Citation, 'type' | 'id'>, 'mla')
}

export function buildMlaInlineCitation(citation: Partial<Citation>): string {
  if (!citation.id) {
    return ''
  }
  const locator = citation.pageNumber?.trim()
  const entry = {
    id: citation.id,
    ...(locator ? { locator, label: 'page' as const } : {}),
  }

  return new Cite([toCslItem(citation as Partial<Citation> & Pick<Citation, 'type' | 'id'>)])
    .format('citation', {
      style: 'mla',
      lang: 'en-US',
      format: 'text',
      entry,
      citationsPre: [],
      citationsPost: [],
    })
    .replace(/\s+/g, ' ')
    .trim()
}

export function buildApaCitation(citation: Partial<Citation> & Pick<Citation, 'type'>): string {
  if (!citation.id) {
    return ''
  }
  return formatCslCitation(citation as Partial<Citation> & Pick<Citation, 'type' | 'id'>, 'apa')
}

export function buildApaInlineCitation(
  citation: Partial<Citation>,
  options?: { narrative?: boolean; paragraphNumber?: string },
): string {
  if (!citation.id) {
    return ''
  }

  const locator = options?.paragraphNumber?.trim()
    || citation.pageNumber?.trim()
    || citation.timestamp?.trim()
  const entry = {
    id: citation.id,
    ...(locator
      ? {
          locator,
          label: options?.paragraphNumber?.trim()
            ? ('paragraph' as const)
            : citation.timestamp?.trim()
              ? ('timestamp' as const)
              : ('page' as const),
        }
      : {}),
    ...(options?.narrative ? { 'author-only': true } : {}),
  }

  return new Cite([toCslItem(citation as Partial<Citation> & Pick<Citation, 'type' | 'id'>)])
    .format('citation', {
      style: 'apa',
      lang: 'en-US',
      format: 'text',
      entry,
      citationsPre: [],
      citationsPost: [],
    })
    .replace(/\s+/g, ' ')
    .trim()
}
