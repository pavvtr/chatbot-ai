
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(request) {
  try {
    const { messages } = await request.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return Response.json(
        { error: "Please provide a message." },
        { status: 400 }
      );
    }

    const validMessages = messages.filter(
      (message) =>
        ["user", "assistant"].includes(message.role) &&
        typeof message.content === "string"
    );

    if (validMessages.length === 0) {
      return Response.json(
        { error: "No valid messages found." },
        { status: 400 }
      );
    }

    const conversation = validMessages
      .map((message) =>
        `${message.role === "user" ? "User" : "Assistant"}: ${message.content}`
      )
      .join("\n\n");

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: conversation,
      config: {
        systemInstruction:
          "You are SmartChat AI, a helpful general-purpose assistant. Answer clearly, accurately, and politely. Use Markdown formatting when helpful.",
      },
    });

    return Response.json({
      reply: response.text,
    });
  } catch (error) {
    console.error("Chat API error:", error);

    return Response.json(
      { error: "Unable to generate a response. Please try again." },
      { status: 500 }
    );
  }
}
