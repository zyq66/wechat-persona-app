// src/renderer/src/screens/SettingsScreen.tsx
import { useState, useEffect } from 'react'

interface Props {
  onBack: () => void
}

export function SettingsScreen({ onBack }: Props) {
  const [apiKey, setApiKey] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    window.api.getApiKey().then(setApiKey)
  }, [])

  async function handleSave() {
    try {
      await window.api.setApiKey(apiKey)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } catch {
      // 保存失败时不显示已保存
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18 }}>←</button>
        <h2 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>设置</h2>
      </div>
      <label style={{ fontSize: 13, color: '#374151', display: 'block', marginBottom: 6 }}>
        Anthropic API Key
      </label>
      <input
        type="password"
        value={apiKey}
        onChange={e => setApiKey(e.target.value)}
        placeholder="sk-ant-..."
        style={{ width: '100%', padding: '8px 12px', border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13, boxSizing: 'border-box', marginBottom: 12 }}
      />
      <button
        onClick={handleSave}
        style={{ padding: '8px 24px', background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer' }}
      >
        {saved ? '已保存 ✓' : '保存'}
      </button>
    </div>
  )
}
