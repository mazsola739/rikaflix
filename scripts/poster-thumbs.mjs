#!/usr/bin/env node
/**
 * Turns the downloaded JPG posters and backdrops into the WebP copies the site serves, sized for where they show:
 *
 *   public/images/posters/<name>.jpg    ->  public/images/posters/<name>.webp        500 px wide (detail page, 2x cards)
 *                                       ->  public/images/posters-342/<name>.webp    342 px wide (cards)
 *                                       ->  public/images/posters-small/<name>.webp  185 px wide (the header rows)
 *   public/images/backdrops/<name>.jpg  ->  public/images/backdrops/<name>.webp      1280 px wide (detail page)
 *
 *   yarn thumbs
 *
 * Then the JPG is deleted and src/data/shows.json is pointed at the .webp file. Safe to run again: copies that
 * already exist are skipped. Run it after `yarn images` (which downloads JPGs). Needs ffmpeg (with libwebp) on the PATH.
 */
import { execFile } from 'node:child_process'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const run = promisify(execFile)
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const IMAGES = path.join(ROOT, 'public', 'images')
const DATA_FILE = path.join(ROOT, 'src', 'data', 'shows.json')
const CONCURRENCY = 8

/** Where each kind of source image goes: folder, width (never enlarged) and WebP quality. */
const OUTPUTS = {
  posters: [
    { folder: 'posters', width: 500, quality: 78 },
    { folder: 'posters-342', width: 342, quality: 78 },
    { folder: 'posters-small', width: 185, quality: 70 }
  ],
  backdrops: [{ folder: 'backdrops', width: 1280, quality: 75 }]
}

const exists = file =>
  fs.access(file).then(
    () => true,
    () => false
  )

const toWebp = (source, target, width, quality) =>
  run('ffmpeg', ['-loglevel', 'error', '-y', '-i', source, '-vf', `scale='min(${width},iw)':-2:flags=lanczos`, '-c:v', 'libwebp', '-quality', String(quality), '-compression_level', '6', target])

const jobs = []
for (const [kind, outputs] of Object.entries(OUTPUTS)) {
  for (const { folder } of outputs) await fs.mkdir(path.join(IMAGES, folder), { recursive: true })
  for (const file of await fs.readdir(path.join(IMAGES, kind))) {
    if (/\.(jpe?g|png)$/i.test(file)) jobs.push({ kind, file })
  }
}

let made = 0
const worker = async () => {
  while (jobs.length) {
    const { kind, file } = jobs.shift()
    const source = path.join(IMAGES, kind, file)
    const name = file.replace(/\.\w+$/, '.webp')
    for (const { folder, width, quality } of OUTPUTS[kind]) {
      const target = path.join(IMAGES, folder, name)
      if (await exists(target)) continue
      await toWebp(source, target, width, quality)
      made++
    }
    await fs.rm(source)
    // The old small JPG copy of a poster (made by earlier versions of this script) is no longer used.
    if (kind === 'posters') await fs.rm(path.join(IMAGES, 'posters-small', file), { force: true })
  }
}
const total = jobs.length
await Promise.all(Array.from({ length: CONCURRENCY }, worker))

// The data points at the WebP files from now on.
const data = await fs.readFile(DATA_FILE, 'utf-8')
await fs.writeFile(DATA_FILE, data.replace(/"(images\/(?:posters|backdrops)\/[^"]+)\.(?:jpe?g|png)"/gi, '"$1.webp"'))

console.log(`Done: ${total} images converted into ${made} WebP files.`)
