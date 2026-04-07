// src/renderer/src/screens/AnalysisProgress.tsx
import { useEffect, useState } from 'react'
import type { Conversation, AnalysisResult } from '../../../../shared/types'

interface Props {
  conversation: Conversation
  onComplete: (result: AnalysisResult) => void
  onError: (err: string) => void
}

export function AnalysisProgress({ conversation, onComplete, onError }: Props) {
  const [step, setStep] = useState<'checking' | 'analyzing' | 'done'>('checking')

  useEffect(() => {
    async function run() {
      const cached = await window.api.readProfile(conversation.contactName)
      if (cached) {
        onComplete(cached)
        return
      }
      setStep('analyzing')
      try {
        const result = await window.api.analyzeConversation(conversation)
        setStep('done')
        onComplete(result)
      } catch (err) {
        onError(String(err))
      }
    }
    run()
  }, [conversation.contactName])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', gap: 16 }}>
      <h2 style={{ fontSize: 18, fontWeight: 600 }}>正在分析「{conversation.contactName}」</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14 }}>
        <div style={{ color: step !== 'checking' ? '#10b981' : '#6366f1' }}>
          {step !== 'checking' ? '✓ ' : '⋯ '}检查缓存
        </div>
        <div style={{ color: step === 'analyzing' ? '#6366f1' : step === 'done' ? '#10b981' : '#d1d5db' }}>
          {step === 'done' ? '✓ ' : step === 'analyzing' ? '⋯ ' : '  '}调用 Claude 分析双方性格
        </div>
      </div>
    </div>
  )
}
