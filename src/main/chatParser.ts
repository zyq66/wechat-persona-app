// src/main/chatParser.ts
import Papa from 'papaparse'
import type { Conversation, Message } from '../shared/types'

interface CSVRow {
  MsgSvrID: string
  Type: string
  IsSender: string
  CreateTime: string
  Talker: string
  Content: string
}

export function parseCSV(csvContent: string): Conversation[] {
  const result = Papa.parse<CSVRow>(csvContent, {
    header: true,
    skipEmptyLines: true
  })

  const map = new Map<string, Message[]>()

  for (const row of result.data) {
    if (row.Type !== '1') continue  // 只处理文字消息
    if (!row.Content?.trim()) continue

    const msgs = map.get(row.Talker) ?? []
    msgs.push({
      id: row.MsgSvrID,
      sender: row.IsSender === '1' ? 'self' : 'other',
      content: row.Content.trim(),
      timestamp: parseInt(row.CreateTime, 10)
    })
    map.set(row.Talker, msgs)
  }

  return Array.from(map.entries()).map(([contactName, messages]) => ({
    contactName,
    messages: messages.sort((a, b) => a.timestamp - b.timestamp)
  }))
}

export function getConversationNames(
  conversations: Conversation[]
): { contactName: string; messageCount: number }[] {
  return conversations.map(c => ({
    contactName: c.contactName,
    messageCount: c.messages.length
  }))
}

export function filterMessages(
  conversation: Conversation,
  sender: 'self' | 'other',
  maxCount = 200
): string[] {
  return conversation.messages
    .filter(m => m.sender === sender)
    .slice(-maxCount)
    .map(m => m.content)
}
