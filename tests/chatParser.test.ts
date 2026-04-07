// tests/chatParser.test.ts
import { describe, it, expect } from 'vitest'
import { parseCSV, getConversationNames } from '../src/main/chatParser'

const SAMPLE_CSV = `MsgSvrID,Type,IsSender,CreateTime,Talker,Content
1001,1,1,1700000001,wxid_abc123,你好
1002,1,0,1700000002,wxid_abc123,hi
1003,1,1,1700000003,wxid_abc123,最近怎么样
1004,1,0,1700000004,wxid_abc123,挺好的
2001,1,1,1700000010,wxid_def456,在吗
2002,1,0,1700000011,wxid_def456,在`

describe('parseCSV', () => {
  it('parses messages and groups by contact', () => {
    const conversations = parseCSV(SAMPLE_CSV)
    expect(conversations).toHaveLength(2)
    const abc = conversations.find(c => c.contactName === 'wxid_abc123')!
    expect(abc.messages).toHaveLength(4)
    expect(abc.messages[0]).toEqual({
      id: '1001',
      sender: 'self',
      content: '你好',
      timestamp: 1700000001
    })
    expect(abc.messages[1].sender).toBe('other')
  })
})

describe('getConversationNames', () => {
  it('returns list of contact names with message counts', () => {
    const conversations = parseCSV(SAMPLE_CSV)
    const names = getConversationNames(conversations)
    expect(names).toEqual([
      { contactName: 'wxid_abc123', messageCount: 4 },
      { contactName: 'wxid_def456', messageCount: 2 }
    ])
  })
})
