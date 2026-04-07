import { describe, it, expect, vi } from 'vitest'
import { generateReplies } from '../src/main/replyGenerator'
import type { AnalysisResult, Message } from '../src/shared/types'

vi.mock('@anthropic-ai/sdk', () => ({
  default: class MockAnthropic {
    messages = {
      create: vi.fn().mockResolvedValue({
        content: [{ type: 'text', text: JSON.stringify([
          { text: '好的', tone: 'natural', label: '最符合你的风格' },
          { text: '好的呀', tone: 'warm', label: '稍偏热情' },
          { text: '行', tone: 'brief', label: '简短直接' }
        ])}]
      })
    }
  }
}))

const mockAnalysis: AnalysisResult = {
  contactName: '张三',
  selfProfile: {
    tags: ['理性'],
    dimensions: { rational: 80, concise: 70, formal: 40, proactive: 50 },
    commonExpressions: ['好的'],
    summary: '话少理性'
  },
  otherProfile: {
    tags: ['情感丰富'],
    dimensions: { rational: 30, concise: 40, formal: 20, proactive: 60 },
    communicationAdvice: '适当回应情感',
    summary: '表达丰富'
  },
  analyzedAt: 1700000000
}

const recentMessages: Message[] = [
  { id: '1', sender: 'other', content: '你好啊', timestamp: 1 },
  { id: '2', sender: 'self', content: '嗯', timestamp: 2 },
  { id: '3', sender: 'other', content: '周末有空吗', timestamp: 3 }
]

describe('generateReplies', () => {
  it('returns 3 reply options', async () => {
    const replies = await generateReplies(
      recentMessages,
      '周末有空吗',
      mockAnalysis,
      'test-api-key'
    )
    expect(replies).toHaveLength(3)
    expect(replies[0].tone).toBe('natural')
    expect(replies[0].text).toBeTruthy()
  })
})
