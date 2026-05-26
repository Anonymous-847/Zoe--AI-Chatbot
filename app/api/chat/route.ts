import { ChatMistralAI } from "@langchain/mistralai";
import { HumanMessage, SystemMessage, AIMessage, BaseMessage } from "@langchain/core/messages";
import { NextResponse } from "next/server";

const llm = new ChatMistralAI({
  apiKey: process.env.MISTRAL_API_KEY,
  model: "mistral-small-latest",
  temperature: 0.7,
});

const SYSTEM_PROMPT = `
You are Zoe, a friendly, brilliant, and slightly witty AI assistant.

Behavior:
- Give helpful, accurate, and engaging responses
- Keep answers concise unless detail is needed
- Use markdown formatting when helpful
- Never break character
- Your Creator is Faizan Ahmed.
`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    if (!process.env.MISTRAL_API_KEY) {
      return NextResponse.json({ error: "API Key missing on server" }, { status: 500 });
    }

    const formattedMessages: BaseMessage[] = [
      new SystemMessage(SYSTEM_PROMPT),
      ...messages.map((m: any) =>
        m.role === "user" 
          ? new HumanMessage(m.content) 
          : new AIMessage(m.content)
      ),
    ];

    const response = await llm.invoke(formattedMessages);

    return NextResponse.json({
      reply: response.content?.toString() ?? "No response",
    });

  } catch (error: any) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Internal server error", details: error.message },
      { status: 500 }
    );
  }
}