// src/renderer/src/screens/ConversationPicker.tsx
import type { Conversation } from '../../../../shared/types'

interface Props {
  conversations: Conversation[]
  onSelect: (conversation: Conversation) => void
  onBack: () => void
}

export function ConversationPicker({ conversations, onSelect, onBack }: Props) {
  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18 }}>←</button>
        <h2 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>选择要分析的对话</h2>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {conversations.map(conv => (
          <div
            key={conv.contactName}
            onClick={() => onSelect(conv)}
            style={{
              padding: '12px 16px',
              border: '1px solid #e5e7eb',
              borderRadius: 8,
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <span style={{ fontWeight: 500 }}>{conv.contactName}</span>
            <span style={{ fontSize: 12, color: '#9ca3af' }}>{conv.messages.length} 条消息</span>
          </div>
        ))}
      </div>
    </div>
  )
}
