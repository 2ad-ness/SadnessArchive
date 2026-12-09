import fs from 'node:fs/promises'
import path from 'node:path'

const REPO_RAW = 'https://raw.githubusercontent.com/fmhy/edit/main/docs'

const OUT_DIR = path.resolve('docs')

const FILES = [
  'ai.md',
  'audio.md',
  'beginners-guide.md',
  'developer-tools.md',
  'downloading.md',
  'educational.md',
  'feedback.md',
  'file-tools.md',
  'gaming-tools.md',
  'gaming.md',
  'image-tools.md',
  'internet-tools.md',
  'linux-macos.md',
  'misc.md',
  'mobile.md',
  'non-english.md',
  'privacy.md',
  'reading.md',
  'social-media-tools.md',
  'storage.md',
  'system-tools.md',
  'text-tools.md',
  'torrenting.md',
  'unsafe.md',
  'video-tools.md',
  'video.md'
]

await fs.mkdir(OUT_DIR, { recursive: true })

for (const file of FILES) {
  const url = `${REPO_RAW}/${file}`
  const res = await fetch(url)

  if (!res.ok) {
    console.warn(`[FMHY Sync] Failed to fetch ${file}: HTTP ${res.status}`)
    continue
  }

  const rawContent = await res.text()
  const outPath = path.join(OUT_DIR, file)
  await fs.writeFile(outPath, rawContent, 'utf8')
  console.log(`[FMHY Sync] Synced: ${file}`)
}
