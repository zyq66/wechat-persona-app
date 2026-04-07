// src/renderer/src/components/ReplyOption.tsx
import type { ReplyOption as ReplyOptionType } from '../../../../shared/types'

interface Props {
  option: ReplyOptionType
  isRecommended: boolean
  onCopy: (text: string) => void
}

export function ReplyOption({ option, isRecommended, onCopy }: Props) {
  return (
    <div
      onClick={() => onCopy(option.text)}
      style={{
        border: isRecommended ? '1px solid #6366f1' : '1px solid #e5e7eb',
        borderRadius: 8,
        padding: '10px 14px',
        cursor: 'pointer',
        marginBottom: 8,
        userSelect: 'none'
      }}
    >
      <div style={{ fontSize: 11, color: isRecommended ? '#6366f1' : '#9ca3af', marginBottom: 4 }}>
        {isRecommended ? '⭐ ' : ''}{option.label}
      </div>
      <div style={{ fontSize: 14 }}>{option.text}</div>
    </div>
  )
}
