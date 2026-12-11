import type { Book, Person } from '../types/book'

export function getCoverUrl(book: Book): string | undefined {
  return book.formats['image/jpeg']
}

export function formatAuthors(authors: Person[]): string {
  if (authors.length === 0) return 'ไม่ทราบผู้แต่ง'
  return authors.map((a) => a.name).join(', ')
}

export function formatLifespan(person: Person): string {
  const { birth_year: b, death_year: d } = person
  if (b === null && d === null) return ''
  return `${b ?? '?'} – ${d ?? '?'}`
}

export function getReadUrl(book: Book): string | undefined {
  return (
    book.formats['text/html'] ??
    book.formats['text/html; charset=utf-8'] ??
    book.formats['application/epub+zip'] ??
    book.formats['text/plain; charset=utf-8']
  )
}
