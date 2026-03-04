import OpenAI from 'openai';
import { AnalysisResult } from '@/types';
import { validateOpenAIResponse } from './validators';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `You are an expert fake news detection AI. Analyze the provided news article and return a strict JSON response with the following structure:

{
  "classification": "Reliable" | "Misleading" | "Fake",
  "misinformation_probability": 0-100,
  "confidence": 0-100,
  "summary": "Brief summary of the article",
  "key_claims": ["claim1", "claim2", ...],
  "manipulative_language_detected": ["example1", "example2", ...],
  "logical_fallacies": ["fallacy1", "fallacy2", ...],
  "bias_analysis": "Analysis of any bias detected",
  "explanation": "Detailed explanation of your analysis",
  "ui_verdict": "User-friendly verdict message"
}

Classification Guide:
- "Reliable": Factual, well-sourced, minimal bias
- "Misleading": Contains some truth but presents it in a misleading way
- "Fake": False information, fabricated content, or propaganda

Analyze for:
1. Source credibility indicators
2. Emotional manipulation tactics
3. Logical fallacies (ad hominem, straw man, false dichotomy, etc.)
4. Factual inconsistencies
5. Bias (political, commercial, ideological)
6. Sensationalist language
7. Missing context or cherry-picked data

Return ONLY valid JSON. Do not include any other text.`;

export interface AnalyzeArticleOptions {
  articleText: string;
  maxRetries?: number;
}

/**
 * Analyze a news article using OpenAI GPT-4
 */
export async function analyzeArticle(
  options: AnalyzeArticleOptions
): Promise<AnalysisResult> {
  const { articleText, maxRetries = 2 } = options;

  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const completion = await openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: SYSTEM_PROMPT,
          },
          {
            role: 'user',
            content: `Analyze this news article:\n\n${articleText}`,
          },
        ],
        temperature: 0.3,
        response_format: { type: 'json_object' },
      });

      const responseContent = completion.choices[0]?.message?.content;

      if (!responseContent) {
        throw new Error('No response content from OpenAI');
      }

      // Parse JSON response
      let parsedResponse: any;
      try {
        parsedResponse = JSON.parse(responseContent);
      } catch (parseError) {
        throw new Error('Invalid JSON response from OpenAI');
      }

      // Validate response structure
      const validation = validateOpenAIResponse(parsedResponse);
      if (!validation.isValid) {
        throw new Error(`Invalid response structure: ${validation.error}`);
      }

      // Return validated result
      return {
        classification: parsedResponse.classification,
        misinformation_probability: parsedResponse.misinformation_probability,
        confidence: parsedResponse.confidence,
        summary: parsedResponse.summary,
        key_claims: parsedResponse.key_claims,
        manipulative_language_detected: parsedResponse.manipulative_language_detected,
        logical_fallacies: parsedResponse.logical_fallacies,
        bias_analysis: parsedResponse.bias_analysis,
        explanation: parsedResponse.explanation,
        ui_verdict: parsedResponse.ui_verdict,
      };
    } catch (error) {
      lastError = error as Error;
      console.error(`Attempt ${attempt + 1} failed:`, error);

      // If this isn't the last retry, wait before trying again
      if (attempt < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 1000 * (attempt + 1)));
      }
    }
  }

  // All retries failed
  throw new Error(
    `Failed to analyze article after ${maxRetries + 1} attempts: ${lastError?.message}`
  );
}

/**
 * Check if OpenAI API key is configured
 */
export function isOpenAIConfigured(): boolean {
  return !!process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.startsWith('sk-');
}
