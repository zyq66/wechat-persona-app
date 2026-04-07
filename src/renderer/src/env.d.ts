/// <reference types="vite/client" />

import type { Conversation, AnalysisResult, ReplyOption, Message } from '../../shared/types'

interface Window {
  api: {
    parseFile(filePath: string): Promise<Conversation[]>
    hasProfile(contactName: string): Promise<boolean>
    readProfile(contactName: string): Promise<AnalysisResult | null>
    analyzeConversation(conversation: Conversation): Promise<AnalysisResult>
    generateReplies(
      recentMessages: Message[],
      latestMessage: string,
      analysis: AnalysisResult
    ): Promise<ReplyOption[]>
    getApiKey(): Promise<string>
    setApiKey(key: string): Promise<void>
    getFilePath(file: File): string
  }
}
