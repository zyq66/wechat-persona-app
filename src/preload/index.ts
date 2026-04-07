// src/preload/index.ts
import { contextBridge, ipcRenderer, webUtils } from 'electron'
import type { Conversation, AnalysisResult, ReplyOption, Message } from '../shared/types'

contextBridge.exposeInMainWorld('api', {
  parseFile: (filePath: string): Promise<Conversation[]> =>
    ipcRenderer.invoke('parse-file', filePath),

  hasProfile: (contactName: string): Promise<boolean> =>
    ipcRenderer.invoke('has-profile', contactName),

  readProfile: (contactName: string): Promise<AnalysisResult | null> =>
    ipcRenderer.invoke('read-profile', contactName),

  analyzeConversation: (conversation: Conversation): Promise<AnalysisResult> =>
    ipcRenderer.invoke('analyze-conversation', conversation),

  generateReplies: (
    recentMessages: Message[],
    latestMessage: string,
    analysis: AnalysisResult
  ): Promise<ReplyOption[]> =>
    ipcRenderer.invoke('generate-replies', recentMessages, latestMessage, analysis),

  getApiKey: (): Promise<string> =>
    ipcRenderer.invoke('get-api-key'),

  setApiKey: (key: string): Promise<void> =>
    ipcRenderer.invoke('set-api-key', key),

  getFilePath: (file: File): string => webUtils.getPathForFile(file)
})
