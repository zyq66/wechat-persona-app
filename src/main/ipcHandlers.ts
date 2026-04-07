// src/main/ipcHandlers.ts
import { ipcMain, app } from 'electron'
import { readFileSync, writeFileSync } from 'fs'
import { join } from 'path'
import { parseCSV } from './chatParser'
import { hasProfile, readProfile, writeProfile } from './profileCache'
import { analyzeConversation } from './analysisEngine'
import { generateReplies } from './replyGenerator'
import type { Conversation, AnalysisResult, Message } from '../shared/types'

function configPath(): string {
  return join(app.getPath('userData'), 'config.json')
}

function getApiKey(): string {
  try {
    const cfg = JSON.parse(readFileSync(configPath(), 'utf-8'))
    return cfg.apiKey ?? ''
  } catch {
    return ''
  }
}

function setApiKey(key: string): void {
  writeFileSync(configPath(), JSON.stringify({ apiKey: key }), 'utf-8')
}

export function registerIpcHandlers(): void {
  ipcMain.handle('parse-file', (_event, filePath: string) => {
    const content = readFileSync(filePath, 'utf-8')
    return parseCSV(content)
  })

  ipcMain.handle('has-profile', (_event, contactName: string) =>
    hasProfile(contactName)
  )

  ipcMain.handle('read-profile', (_event, contactName: string) =>
    readProfile(contactName)
  )

  ipcMain.handle('analyze-conversation', async (_event, conversation: Conversation) => {
    const apiKey = getApiKey()
    const result = await analyzeConversation(conversation, apiKey)
    writeProfile(result)
    return result
  })

  ipcMain.handle(
    'generate-replies',
    (_event, recentMessages: Message[], latestMessage: string, analysis: AnalysisResult) =>
      generateReplies(recentMessages, latestMessage, analysis, getApiKey())
  )

  ipcMain.handle('get-api-key', () => getApiKey())

  ipcMain.handle('set-api-key', (_event, key: string) => setApiKey(key))
}
