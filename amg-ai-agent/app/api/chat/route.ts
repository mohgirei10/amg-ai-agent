
import { NextResponse } from 'next/server'
import { agents } from '@/lib/data'
import type { Message } from '@/types'

type ChatRequest = {
  messages?: Message[]
  agentId?: string
}

type GeminiResponse = {
  steps?: {
    type?: string
    content?: {
      type?: string
      text?: string
    }[]
  }[]
  error?: {
    message?: string
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as ChatRequest
    const messages = body.messages

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { reply: 'Please send a valid conversation.' },
        { status: 400 }
      )
    }

    const apiKey = process.env.GEMINI_API_KEY

    if (!apiKey) {
      return NextResponse.json({
        reply: 'Please configure GEMINI_API_KEY in .env.local'
      })
    }

    const agent = agents.find(a => a.id === body.agentId)

    const transcript = messages
      .map(m => `${m.role}: ${m.content}`)
      .join('\n\n')

    const input = `${agent?.prompt ?? 'You are a helpful AI assistant.'}

Continue this conversation:

${transcript}`

    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/interactions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          model: process.env.GEMINI_MODEL ?? 'gemini-3.8-flash',
          input,
          store: false,
        }),
      }
    )

    const data = await response.json() as GeminiResponse

    if (!response.ok) {
      return NextResponse.json(
        { reply: data.error?.message ?? 'Gemini request failed.' },
        { status: response.status }
      )
    }

    const reply = data.steps
      ?.filter(step => step.type === 'model_output')
      .flatMap(step => step.content ?? [])
      .filter(part => part.type === 'text')
      .map(part => part.text ?? '')
      .join('')
      .trim()

    return NextResponse.json({
      reply: reply || 'No response generated.'
    })

  } catch {
    return NextResponse.json(
      { reply: 'Something went wrong connecting to Gemini.' },
      { status: 500 }
    )
  }
}
