import { mkdir, writeFile } from 'node:fs/promises'

const targets = [
  ['books-page1.json', 'https://gutendex.com/books/?page=1'],
  ['book-detail-1342.json', 'https://gutendex.com/books/1342/'],
]

await mkdir('sample-data', { recursive: true })
for (const [file, url] of targets) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`)
  await writeFile(`sample-data/${file}`, JSON.stringify(await res.json(), null, 2))
  console.log('saved', file)
}
