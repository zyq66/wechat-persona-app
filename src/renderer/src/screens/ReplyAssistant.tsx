// src/renderer/src/screens/ReplyAssistant.tsx
import { useState } from 'react'
import { ReplyOption } from '../components/ReplyOption'
import type { AnalysisResult, ReplyOption as ReplyOptionType, Message } from '../../../../shared/types'

interface Props {
  analysis: AnalysisResult
  recentMessages: Message[]
  onBack: () => void
}

export function ReplyAssistant({ analysis, recentMessages, onBack }: Props) {
  const [input, setInput] = useState('')
  const [replies, setReplies] = useState<ReplyOptionType[]>([])
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function handleGenerate() {
    if (!input.trim()) return
    setLoading(true)
    setError(null)
    try {
      const result = await window.api.generateReplies(recentMessages, input.trim(), analysis)
      setReplies(result)
    } catch (err) {
      setError('生成失败：' + String(err))
    } finally {
      setLoading(false)
    }
  }

  function handleCopy(text: string) {
    navigator.clipboard.writeText(text)
    setCopied(text)
    setTimeout(() => setCopied(null), 1500)
  }

  return (
    <div style={{ padding: 24, display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 20, height: '100vh', boxSizing: 'border-box' }}>
      {/* 左侧：上下文 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18 }}>←</button>
          <h2 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>回复助手</h2>
        </div>

        <div style={{ border: '1px solid #e5e7eb', borderRadius: 10, flex: 1, padding: 12, overflowY: 'auto' }}>
          <div style={{ fontSize: 11, color: '#9ca3af', marginBottom: 8 }}>最近对话</div>
          {recentMessages.slice(-4).map(m => (
            <div
              key={m.id}
              style={{
                display: 'flex',
                justifyContent: m.sender === 'self' ? 'flex-end' : 'flex-start',
                marginBottom: 6
              }}
            >
              <div style={{
                background: m.sender === 'self' ? '#6366f1' : '#f3f4f6',
                color: m.sender === 'self' ? '#fff' : '#111',
                padding: '6px 10px',
                borderRadius: 10,
                fontSize: 13,
                maxWidth: '80%'
              }}>{m.content}</div>
            </div>
          ))}
        </div>

        <div style={{ background: '#f9fafb', borderRadius: 8, padding: 10, fontSize: 12 }}>
          <div style={{ color: '#9ca3af', marginBottom: 6 }}>基于双方画像生成</div>
          <div style={{ display: 'flex', gap: 6 }}>
            <span style={{ background: '#6366f1', color: '#fff', padding: '2px 8px', borderRadius: 20, fontSize: 11 }}>我：{analysis.selfProfile.tags[0]}</span>
            <span style={{ background: '#f3f4f6', color: '#374151', padding: '2px 8px', borderRadius: 20, fontSize: 11 }}>对方：{analysis.otherProfile.tags[0]}</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleGenerate()}
            placeholder="对方说了什么？"
            style={{ flex: 1, padding: '8px 12px', border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13 }}
          />
          <button
            onClick={handleGenerate}
            disabled={loading || !input.trim()}
            style={{ padding: '8px 14px', background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 13 }}
          >
            {loading ? '...' : '生成'}
          </button>
        </div>
      </div>

      {/* 右侧：推荐回复 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 44 }}>
        <div style={{ fontSize: 12, color: '#9ca3af', marginBottom: 4 }}>
          {replies.length > 0 ? '点击任意一条复制' : '输入对方消息后点击生成'}
        </div>
        {error && <div style={{ color: '#ef4444', fontSize: 12 }}>{error}</div>}
        {replies.map((r, i) => (
          <ReplyOption
            key={i}
            option={r}
            isRecommended={i === 0}
            onCopy={handleCopy}
          />
        ))}
        {copied && (
          <div style={{ textAlign: 'center', color: '#10b981', fontSize: 12 }}>已复制：{copied}</div>
        )}
        {replies.length > 0 && (
          <button
            onClick={handleGenerate}
            disabled={loading}
            style={{ marginTop: 8, padding: '8px 0', background: 'none', border: '1px solid #e5e7eb', borderRadius: 8, cursor: loading ? 'not-allowed' : 'pointer', color: '#6b7280', fontSize: 13 }}
          >
            换一批
          </button>
        )}
      </div>
    </div>
  )
}
