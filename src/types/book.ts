export interface Person {
  name: string
  birth_year: number | null
  death_year: number | null
}

export type BookFormats = Record<string, string>

export interface Book {
  id: number
  title: string
  authors: Person[]
  translators: Person[]
  subjects: string[]
  bookshelves: string[]
  languages: string[]
  copyright: boolean | null
  media_type: string
  formats: BookFormats
  download_count: number
}

export interface GutendexResponse {
  count: number
  next: string | null
  previous: string | null
  results: Book[]
}

export interface BookListParams {
  page: number
  search: string
  topic: string
  languages: string
}
