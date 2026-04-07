// src/renderer/src/App.tsx
import { useState } from 'react'
import { ImportScreen } from './screens/ImportScreen'
import { ConversationPicker } from './screens/ConversationPicker'
import { AnalysisProgress } from './screens/AnalysisProgress'
import { DualReportView } from './screens/DualReportView'
import { ReplyAssistant } from './screens/ReplyAssistant'
import { SettingsScreen } from './screens/SettingsScreen'
import type { Conversation, AnalysisResult } from '../../../shared/types'

type Screen = 'import' | 'picker' | 'analyzing' | 'report' | 'reply' | 'settings'

export default function App() {
  const [screen, setScreen] = useState<Screen>('import')
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selected, setSelected] = useState<Conversation | null>(null)
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null)

  return (
    <div style={{ fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif', height: '100vh', overflow: 'hidden' }}>
      {screen === 'import' && (
        <ImportScreen
          onImported={convs => { setConversations(convs); setScreen('picker') }}
          onSettings={() => setScreen('settings')}
        />
      )}
      {screen === 'picker' && (
        <ConversationPicker
          conversations={conversations}
          onSelect={conv => { setSelected(conv); setScreen('analyzing') }}
          onBack={() => setScreen('import')}
        />
      )}
      {screen === 'analyzing' && selected && (
        <AnalysisProgress
          conversation={selected}
          onComplete={result => { setAnalysis(result); setScreen('report') }}
          onError={err => { alert(err); setScreen('picker') }}
        />
      )}
      {screen === 'report' && analysis && selected && (
        <DualReportView
          result={analysis}
          onReply={() => setScreen('reply')}
          onReanalyze={() => { setAnalysis(null); setScreen('analyzing') }}
          onBack={() => setScreen('picker')}
        />
      )}
      {screen === 'reply' && analysis && selected && (
        <ReplyAssistant
          analysis={analysis}
          recentMessages={selected.messages.slice(-20)}
          onBack={() => setScreen('report')}
        />
      )}
      {screen === 'settings' && (
        <SettingsScreen onBack={() => setScreen('import')} />
      )}
    </div>
  )
}
