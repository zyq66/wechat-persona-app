// src/renderer/src/screens/DualReportView.tsx
import { DimensionBar } from '../components/DimensionBar'
import type { AnalysisResult } from '../../../../shared/types'

interface Props {
  result: AnalysisResult
  onReply: () => void
  onReanalyze: () => void
  onBack: () => void
}

export function DualReportView({ result, onReply, onReanalyze, onBack }: Props) {
  const { selfProfile: s, otherProfile: o } = result

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18 }}>←</button>
        <h2 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>「{result.contactName}」分析报告</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
        {/* 我的报告 */}
        <div style={{ border: '1px solid #6366f1', borderRadius: 10, padding: 16 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: '#6366f1', marginBottom: 12 }}>我的对话风格</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
            {s.tags.map(tag => (
              <span key={tag} style={{ background: '#eef2ff', color: '#6366f1', padding: '2px 10px', borderRadius: 20, fontSize: 12 }}>{tag}</span>
            ))}
          </div>
          <DimensionBar leftLabel="感性" rightLabel="理性" value={s.dimensions.rational} />
          <DimensionBar leftLabel="详细" rightLabel="简短" value={s.dimensions.concise} />
          <DimensionBar leftLabel="随意" rightLabel="正式" value={s.dimensions.formal} />
          <DimensionBar leftLabel="被动" rightLabel="主动" value={s.dimensions.proactive} />
          <div style={{ marginTop: 12, fontSize: 12, color: '#6b7280' }}>
            <strong>常用表达：</strong>{s.commonExpressions.join('、')}
          </div>
        </div>

        {/* 对方报告 */}
        <div style={{ border: '1px solid #e5e7eb', borderRadius: 10, padding: 16 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 12 }}>对方性格分析</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
            {o.tags.map(tag => (
              <span key={tag} style={{ background: '#f3f4f6', color: '#374151', padding: '2px 10px', borderRadius: 20, fontSize: 12 }}>{tag}</span>
            ))}
          </div>
          <DimensionBar leftLabel="感性" rightLabel="理性" value={o.dimensions.rational} />
          <DimensionBar leftLabel="详细" rightLabel="简短" value={o.dimensions.concise} />
          <DimensionBar leftLabel="随意" rightLabel="正式" value={o.dimensions.formal} />
          <DimensionBar leftLabel="被动" rightLabel="主动" value={o.dimensions.proactive} />
          <div style={{ marginTop: 12, fontSize: 12, color: '#6b7280' }}>
            <strong>沟通建议：</strong>{o.communicationAdvice}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        <button
          onClick={onReply}
          style={{ flex: 1, padding: '10px 0', background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 500 }}
        >
          进入回复助手 →
        </button>
        <button
          onClick={onReanalyze}
          style={{ padding: '10px 20px', background: 'none', border: '1px solid #e5e7eb', borderRadius: 8, cursor: 'pointer', color: '#6b7280' }}
        >
          重新分析
        </button>
      </div>
    </div>
  )
}
