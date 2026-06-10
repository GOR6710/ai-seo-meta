import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'placeholder-for-build-only',
});

export async function generateMetaDescription(content: string): Promise<string> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: `You are a SEO meta description generator. Generate an optimized meta description based on the content provided.
        
Rules:
1. Keep it under 160 characters (including spaces)
2. Include the main keyword naturally
3. Make it compelling and action-oriented
4. Include a call-to-action when appropriate
5. Return ONLY the meta description text, no quotes, no labels`
      },
      {
        role: 'user',
        content: `Generate an SEO-optimized meta description for this content:\n\n${content.substring(0, 3000)}`
      }
    ],
    max_tokens: 200,
  });

  return (response.choices[0].message.content || 'A helpful resource about your searched topic. Click to learn more.').trim();
}
