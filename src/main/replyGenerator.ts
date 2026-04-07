import Anthropic from '@anthropic-ai/sdk'
import type { AnalysisResult, Message, ReplyOption } from '../shared/types'

const MODEL = 'claude-sonnet-4-6'

function formatRecentMessages(messages: Message[]): string {
  return messages
    .slice(-5)
    .map(m => `${m.sender === 'self' ? '我' : '对方'}：${m.content}`)
    .join('\n')
}

function buildPrompt(
  recentMessages: Message[],
  latestMessage: string,
  analysis: AnalysisResult
): string {
  return `你是一个回复助手。请根据以下信息生成 3 条回复建议：

我的风格：${analysis.selfProfile.summary}
对方性格：${analysis.otherProfile.summary}

最近对话：
${formatRecentMessages(recentMessages)}

对方最新消息：${latestMessage}

以 JSON 数组格式返回（不要有其他文字）：
[
  { "text": "回复内容", "tone": "natural", "label": "最符合你的风格" },
  { "text": "回复内容", "tone": "warm", "label": "稍偏热情" },
  { "text": "回复内容", "tone": "brief", "label": "简短直接" }
]`
}

export async function generateReplies(
  recentMessages: Message[],
  latestMessage: string,
  analysis: AnalysisResult,
  apiKey: string
): Promise<ReplyOption[]> {
  const client = new Anthropic({ apiKey })
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 512,
    messages: [{ role: 'user', content: buildPrompt(recentMessages, latestMessage, analysis) }]
  })
  const block = response.content[0]
  if (block.type !== 'text') throw new Error('Unexpected response type')
  const text = block.text.replace(/```(?:json)?\s*([\s\S]*?)```/, '$1').trim()
  return JSON.parse(text) as ReplyOption[]
}
