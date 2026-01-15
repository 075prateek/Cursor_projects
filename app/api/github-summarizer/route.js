import { query } from "../../../lib/db.js";
import { NextResponse } from "next/server";
import { requireAuth } from "../../../lib/auth.js";
import { ChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { z } from "zod";

const outputSchema = z.object({
  summary: z.string().describe("A comprehensive summary of the GitHub repository"),
  cool_facts: z.array(z.string()).describe("A list of interesting facts about the repository"),
});

const promptTemplate = ChatPromptTemplate.fromMessages([
  [
    "system",
    "You are an expert at analyzing GitHub repositories. Summarize the repository based on the README content provided.",
  ],
  [
    "human",
    "Summarize this github repository from this readme file content:\n\n{readmeContent}",
  ],
]);

const createSummarizerChain = () => {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY environment variable is not set");
  }

  const llm = new ChatOpenAI({
    modelName: "gpt-3.5-turbo",
    temperature: 0.7,
    openAIApiKey: process.env.OPENAI_API_KEY,
  });

  const structuredLlm = llm.withStructuredOutput(outputSchema);

  const chain = promptTemplate.pipe(structuredLlm);

  return chain;
};

export async function POST(request) {
  const authError = await requireAuth();
  if (authError) return authError;

  try {
    const body = await request.json();
    const { apiKey, readmeContent } = body;

    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          error: "API key is required",
        },
        { status: 400 }
      );
    }

    if (!readmeContent) {
      return NextResponse.json(
        {
          success: false,
          error: "readmeContent is required",
        },
        { status: 400 }
      );
    }

    const result = await query(
      "SELECT id, name, key_value FROM api_keys WHERE key_value = $1",
      [apiKey]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          valid: false,
          error: "Invalid API key",
        },
        { status: 200 }
      );
    }

    const chain = createSummarizerChain();

    const response = await chain.invoke({
      readmeContent,
    });

    return NextResponse.json(
      {
        success: true,
        valid: true,
        data: {
          id: result.rows[0].id,
          name: result.rows[0].name,
          summary: response.summary,
          cool_facts: response.cool_facts,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in github-summarizer:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to process request",
        message: error.message,
      },
      { status: 500 }
    );
  }
}
