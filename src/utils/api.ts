import type { Character, Message } from '@/types/character'

// Mock responses for each character
const MOCK_RESPONSES: Record<string, string[]> = {
  shen: [
    '……嗯，我明白了。',
    '这点小事，不必担心。',
    '你今天……还好吗？',
    '任务已经完成了。你有什么需要？',
    '……我不太擅长说这种话。但你……很重要。',
    '无论发生什么，我都会处理。',
    '休息吧。这里很安全。',
  ],
  li: [
    '哦？你这么说，让我很感兴趣呢。',
    '让我想想……或许我可以帮你。',
    '你真的很可爱，你知道吗？',
    '今晚的月色不错，不如我们多聊一会儿？',
    '你心里的想法，我都看得出来哦。',
    '别担心，我会一直在你身边的。',
    '嗯……这个话题很有趣。继续说？',
  ],
  qi: [
    '哇！你这个想法太棒了！',
    '哼，才不是为了你才这么做的呢！',
    '本少爷当然能做到啦！',
    '你居然会来找我，是不是想我了？',
    '没问题！交给我吧！',
    '嘿嘿，我就知道你会来找我的～',
    '等等我！我也要一起去！',
  ],
  qin: [
    '嗯。说。',
    '知道了。退下。',
    '……坐下。陪我一会儿。',
    '不必多问。执行就是。',
    '你的安全，我负责。',
    '没必要担心。有我在。',
    '今天表现不错。继续。',
  ],
  xia: [
    '又一次相遇了呢……这种感觉，很奇妙。',
    '时间对我们来说，或许是另一种意义的存在。',
    '我记得……好像在某个时间线里，我们也这样聊过。',
    '你相信命运吗？我……开始相信了。',
    '每一次见到你，都像是久别重逢。',
    '过去、现在、未来……在这个瞬间，都很清晰。',
    '能这样安静地待着，真好。',
  ]
}

// Simulate network delay
function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// Mock API function
export async function sendMessage(
  character: Character,
  _messages: Message[]
): Promise<string> {
  // Simulate network delay (1-2 seconds)
  await delay(1000 + Math.random() * 1000)

  // Get character-specific responses
  const responses = MOCK_RESPONSES[character.id] || ['……']

  // Return random response
  return responses[Math.floor(Math.random() * responses.length)]
}

// Export for future real API integration
export const api = {
  sendMessage
}
