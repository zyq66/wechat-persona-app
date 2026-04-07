import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs'
import { join } from 'path'
import { homedir } from 'os'
import type { AnalysisResult } from '../shared/types'

const DEFAULT_DIR = join(homedir(), '.wechat-persona', 'profiles')

function ensureDir(dir: string): void {
  mkdirSync(dir, { recursive: true })
}

function profilePath(contactName: string, dir: string): string {
  const safe = contactName.replace(/[/\\:*?"<>|]/g, '_')
  return join(dir, `${safe}.json`)
}

export function hasProfile(
  contactName: string,
  dir: string = DEFAULT_DIR
): boolean {
  return existsSync(profilePath(contactName, dir))
}

export function readProfile(
  contactName: string,
  dir: string = DEFAULT_DIR
): AnalysisResult | null {
  const p = profilePath(contactName, dir)
  if (!existsSync(p)) return null
  return JSON.parse(readFileSync(p, 'utf-8')) as AnalysisResult
}

export function writeProfile(
  result: AnalysisResult,
  dir: string = DEFAULT_DIR
): void {
  ensureDir(dir)
  writeFileSync(profilePath(result.contactName, dir), JSON.stringify(result, null, 2), 'utf-8')
}
