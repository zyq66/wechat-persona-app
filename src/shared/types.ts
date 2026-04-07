// src/shared/types.ts

export interface Message {
  id: string
  sender: 'self' | 'other'
  content: string
  timestamp: number
}

export interface Conversation {
  contactName: string
  messages: Message[]
}

export interface ProfileDimensions {
  rational: number    // 0=感性, 100=理性
  concise: number     // 0=详细, 100=简短
  formal: number      // 0=随意, 100=正式
  proactive: number   // 0=被动, 100=主动
}

export interface SelfProfile {
  tags: string[]
  dimensions: ProfileDimensions
  commonExpressions: string[]
  summary: string
}

export interface OtherProfile {
  tags: string[]
  dimensions: ProfileDimensions
  communicationAdvice: string
  summary: string
}

export interface AnalysisResult {
  contactName: string
  selfProfile: SelfProfile
  otherProfile: OtherProfile
  analyzedAt: number  // Unix timestamp
}

export interface ReplyOption {
  text: string
  tone: 'natural' | 'warm' | 'brief'
  label: string
}

export type Screen =
  | 'import'
  | 'picker'
  | 'analyzing'
  | 'report'
  | 'reply'
  | 'settings'
