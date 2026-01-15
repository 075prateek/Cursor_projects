import { NextResponse } from "next/server";
import { requireAuth } from "../../../lib/auth.js";
import { supabase } from "../../../lib/supabaseClient.js";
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

    // Fetch API key with usage and rate_limit columns
    const { data: apiKeyData, error: apiKeyError } = await supabase
      .from("api_keys")
      .select("id, name, key_value, usage, rate_limit")
      .eq("key_value", apiKey)
      .single();

    if (apiKeyError || !apiKeyData) {
      if (apiKeyError?.code === "PGRST116") {
        return NextResponse.json(
          {
            success: false,
            valid: false,
            error: "Invalid API key",
          },
          { status: 200 }
        );
      }
      console.error("Error validating API key:", apiKeyError);
      return NextResponse.json(
        {
          success: false,
          valid: false,
          error: "Failed to validate API key",
          message: apiKeyError?.message,
        },
        { status: 200 }
      );
    }

    // Check rate limit before proceeding
    const currentUsage = apiKeyData.usage ?? 0;
    const rateLimit = apiKeyData.rate_limit ?? 100;

    if (currentUsage >= rateLimit) {
      return NextResponse.json(
        {
          success: false,
          valid: true,
          error: "Rate limit exceeded",
          message: `API key has reached its usage limit of ${rateLimit}. Current usage: ${currentUsage}`,
          rateLimit: rateLimit,
          currentUsage: currentUsage,
        },
        { status: 429 }
      );
    }

    // Increment usage atomically before processing
    const { data: updatedApiKey, error: updateError } = await supabase
      .from("api_keys")
      .update({ usage: currentUsage + 1 })
      .eq("id", apiKeyData.id)
      .select("usage")
      .single();

    if (updateError) {
      console.error("Error incrementing API key usage:", updateError);
      // Continue with the request even if usage increment fails
      // (logging the error but not blocking the user)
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
          id: apiKeyData.id,
          name: apiKeyData.name,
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
