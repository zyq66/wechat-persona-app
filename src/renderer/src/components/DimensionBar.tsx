// src/renderer/src/components/DimensionBar.tsx
interface Props {
  leftLabel: string
  rightLabel: string
  value: number  // 0-100, 越大越靠右
}

export function DimensionBar({ leftLabel, rightLabel, value }: Props) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
        <span>{leftLabel}</span>
        <span>{rightLabel}</span>
      </div>
      <div style={{ background: '#e5e7eb', borderRadius: 4, height: 6 }}>
        <div style={{
          background: '#6366f1',
          height: 6,
          borderRadius: 4,
          width: `${value}%`,
          transition: 'width 0.3s ease'
        }} />
      </div>
    </div>
  )
}
