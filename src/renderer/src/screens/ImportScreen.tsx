// src/renderer/src/screens/ImportScreen.tsx
import { useState } from 'react'
import type { Conversation } from '../../../../shared/types'

interface Props {
  onImported: (conversations: Conversation[]) => void
  onSettings: () => void
}

export function ImportScreen({ onImported, onSettings }: Props) {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (!file) return
    setLoading(true)
    setError(null)
    try {
      const filePath = window.api.getFilePath(file)
      const conversations = await window.api.parseFile(filePath)
      if (conversations.length === 0) {
        setError('未找到对话，请检查文件格式')
        return
      }
      onImported(conversations)
    } catch (err) {
      setError('解析失败：' + String(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', gap: 16 }}>
      <h1 style={{ fontSize: 24, fontWeight: 600 }}>WechatPersona</h1>
      <p style={{ color: '#6b7280', fontSize: 14 }}>先用 WeChatMsg 导出聊天记录，再拖入下方</p>
      <div
        onDrop={handleDrop}
        onDragOver={e => e.preventDefault()}
        style={{
          width: 320,
          height: 160,
          border: '2px dashed #d1d5db',
          borderRadius: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 14,
          color: '#9ca3af',
          cursor: 'pointer'
        }}
      >
        {loading ? '解析中...' : '拖入 CSV / JSON 文件'}
      </div>
      {error && <p style={{ color: '#ef4444', fontSize: 13 }}>{error}</p>}
      <button onClick={onSettings} style={{ fontSize: 12, color: '#9ca3af', background: 'none', border: 'none', cursor: 'pointer' }}>
        设置 API Key
      </button>
    </div>
  )
}
