// src/ai/flows/suggest-layout.ts
'use server';
/**
 * @fileOverview AI tool that suggests visually appealing layouts for blog posts.
 *
 * - suggestLayout - A function that suggests layouts for blog posts.
 * - SuggestLayoutInput - The input type for the suggestLayout function.
 * - SuggestLayoutOutput - The return type for the suggestLayout function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestLayoutInputSchema = z.object({
  content: z.string().describe('The content of the blog post.'),
  theme: z.string().describe('The theme of the blog.'),
});
export type SuggestLayoutInput = z.infer<typeof SuggestLayoutInputSchema>;

const SuggestLayoutOutputSchema = z.object({
  layoutSuggestions: z
    .array(z.string())
    .describe('An array of layout suggestions for the blog post.'),
});
export type SuggestLayoutOutput = z.infer<typeof SuggestLayoutOutputSchema>;

export async function suggestLayout(input: SuggestLayoutInput): Promise<SuggestLayoutOutput> {
  return suggestLayoutFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestLayoutPrompt',
  input: {schema: SuggestLayoutInputSchema},
  output: {schema: SuggestLayoutOutputSchema},
  prompt: `You are an AI layout assistant that suggests visually appealing layouts for blog posts based on the content and theme.

  Content: {{{content}}}
  Theme: {{{theme}}}

  Suggest three visually appealing layouts for this blog post.`,
});

const suggestLayoutFlow = ai.defineFlow(
  {
    name: 'suggestLayoutFlow',
    inputSchema: SuggestLayoutInputSchema,
    outputSchema: SuggestLayoutOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
