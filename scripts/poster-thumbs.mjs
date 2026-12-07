#!/usr/bin/env node
/**
 * Makes the small poster copies used by the scrolling header rows:
 * public/images/posters/<file>.jpg  ->  public/images/posters-small/<file>.jpg (185 px wide, ~6 KB each).
 *
 *   yarn thumbs
 *
 * The header shows the posters at 132 px and blurred, so the 500 px originals (~100 KB each) would only make it
 * load slower. Safe to run again: existing copies are skipped. Needs ffmpeg on the PATH.
 */
import { execFile } from 'node:child_process'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const run = promisify(execFile)
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE = path.join(ROOT, 'public', 'images', 'posters')
const TARGET = path.join(ROOT, 'public', 'images', 'posters-small')
const WIDTH = 185
const CONCURRENCY = 8

await fs.mkdir(TARGET, { recursive: true })
const existing = new Set(await fs.readdir(TARGET))
const files = (await fs.readdir(SOURCE)).filter(file => /\.jpe?g$/i.test(file) && !existing.has(file))

let made = 0
const worker = async () => {
  while (files.length) {
    const file = files.shift()
    await run('ffmpeg', ['-loglevel', 'error', '-y', '-i', path.join(SOURCE, file), '-vf', `scale=${WIDTH}:-2`, '-q:v', '6', path.join(TARGET, file)])
    made++
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker))
console.log(`Done: ${made} small posters made, ${existing.size} already present.`)
