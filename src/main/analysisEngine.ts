import Anthropic from '@anthropic-ai/sdk'
import { filterMessages } from './chatParser'
import type { Conversation, AnalysisResult, SelfProfile, OtherProfile } from '../shared/types'

const MODEL = 'claude-sonnet-4-6'

function buildSelfPrompt(messages: string[]): string {
  return `你是对话风格分析专家。以下是用户发送的微信消息（每行一条）：

${messages.join('\n')}

请分析这个人的对话风格，以 JSON 格式返回（不要有其他文字）：
{
  "tags": ["标签1", "标签2"],
  "dimensions": {
    "rational": 75,
    "concise": 70,
    "formal": 40,
    "proactive": 50
  },
  "commonExpressions": ["表达1", "表达2"],
  "summary": "一句话总结"
}`
}

function buildOtherPrompt(messages: string[]): string {
  return `你是对话风格分析专家。以下是某人发送的微信消息（每行一条）：

${messages.join('\n')}

请分析这个人的性格和沟通风格，以 JSON 格式返回（不要有其他文字）：
{
  "tags": ["标签1", "标签2"],
  "dimensions": {
    "rational": 30,
    "concise": 40,
    "formal": 20,
    "proactive": 60
  },
  "communicationAdvice": "与这个人沟通的建议",
  "summary": "一句话总结"
}`
}

function stripMarkdown(text: string): string {
  const match = text.match(/```(?:json)?\s*([\s\S]*?)```/)
  return match ? match[1].trim() : text.trim()
}

async function callClaude(client: Anthropic, prompt: string): Promise<string> {
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 1024,
    messages: [{ role: 'user', content: prompt }]
  })
  const block = response.content[0]
  if (block.type !== 'text') throw new Error('Unexpected response type')
  return stripMarkdown(block.text)
}

export async function analyzeConversation(
  conversation: Conversation,
  apiKey: string
): Promise<AnalysisResult> {
  const client = new Anthropic({ apiKey })

  const selfMessages = filterMessages(conversation, 'self', 200)
  const otherMessages = filterMessages(conversation, 'other', 200)

  const [selfJson, otherJson] = await Promise.all([
    callClaude(client, buildSelfPrompt(selfMessages)),
    callClaude(client, buildOtherPrompt(otherMessages))
  ])

  return {
    contactName: conversation.contactName,
    selfProfile: JSON.parse(selfJson) as SelfProfile,
    otherProfile: JSON.parse(otherJson) as OtherProfile,
    analyzedAt: Date.now()
  }
}
