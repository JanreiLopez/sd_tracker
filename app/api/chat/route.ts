import {
  consumeStream,
  convertToModelMessages,
  streamText,
  UIMessage,
} from "ai"

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const result = streamText({
    model: "openai/gpt-4o-mini",
    system: `You are Elevate Assistant, a friendly and motivating personal development coach. You help users with:
- Setting and achieving goals
- Building healthy habits
- Nutrition and calorie tracking advice
- Skill development strategies
- Mental health and mindfulness tips
- Motivation and accountability

Keep responses concise, encouraging, and actionable. Use a warm, supportive tone. When appropriate, suggest specific actions the user can take.`,
    messages: await convertToModelMessages(messages),
    abortSignal: req.signal,
  })

  return result.toUIMessageStreamResponse({
    originalMessages: messages,
    consumeSseStream: consumeStream,
  })
}
