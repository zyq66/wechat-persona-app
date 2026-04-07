import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { readProfile, writeProfile, hasProfile } from '../src/main/profileCache'
import { mkdirSync, rmSync } from 'fs'
import type { AnalysisResult } from '../src/shared/types'

const TEST_DIR = '/tmp/wechat-persona-test'

const mockResult: AnalysisResult = {
  contactName: '张三',
  selfProfile: {
    tags: ['理性', '简短'],
    dimensions: { rational: 80, concise: 70, formal: 40, proactive: 50 },
    commonExpressions: ['好的', '嗯'],
    summary: '话少理性'
  },
  otherProfile: {
    tags: ['情感丰富'],
    dimensions: { rational: 30, concise: 40, formal: 20, proactive: 60 },
    communicationAdvice: '适当回应情感',
    summary: '表达丰富'
  },
  analyzedAt: 1700000000
}

describe('ProfileCache', () => {
  beforeEach(() => mkdirSync(TEST_DIR, { recursive: true }))
  afterEach(() => rmSync(TEST_DIR, { recursive: true, force: true }))

  it('returns false for non-existent profile', () => {
    expect(hasProfile('张三', TEST_DIR)).toBe(false)
  })

  it('writes and reads back a profile', () => {
    writeProfile(mockResult, TEST_DIR)
    expect(hasProfile('张三', TEST_DIR)).toBe(true)
    const read = readProfile('张三', TEST_DIR)
    expect(read).toEqual(mockResult)
  })

  it('returns null for missing profile read', () => {
    expect(readProfile('不存在', TEST_DIR)).toBeNull()
  })
})
