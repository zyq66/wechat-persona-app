import { describe, it, expect, vi } from 'vitest'
import { analyzeConversation } from '../src/main/analysisEngine'
import type { Conversation } from '../src/shared/types'

vi.mock('@anthropic-ai/sdk', () => ({
  default: class MockAnthropic {
    messages = {
      create: vi.fn().mockResolvedValue({
        content: [{ type: 'text', text: JSON.stringify({
          tags: ['理性', '简短'],
          dimensions: { rational: 80, concise: 70, formal: 40, proactive: 50 },
          commonExpressions: ['好的', '嗯'],
          summary: '话少理性'
        })}]
      })
    }
  }
}))

const mockConversation: Conversation = {
  contactName: '张三',
  messages: [
    { id: '1', sender: 'self', content: '好的', timestamp: 1 },
    { id: '2', sender: 'other', content: '谢谢', timestamp: 2 },
    { id: '3', sender: 'self', content: '嗯', timestamp: 3 }
  ]
}

describe('analyzeConversation', () => {
  it('returns selfProfile and otherProfile', async () => {
    const result = await analyzeConversation(mockConversation, 'test-api-key')
    expect(result.contactName).toBe('张三')
    expect(result.selfProfile.tags).toContain('理性')
    expect(result.otherProfile).toBeDefined()
    expect(typeof result.analyzedAt).toBe('number')
  })
})
