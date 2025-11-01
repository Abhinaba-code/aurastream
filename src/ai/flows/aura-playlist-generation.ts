'use server';

/**
 * @fileOverview Generates a personalized playlist based on a user-provided prompt.
 *
 * - generateAuraPlaylist - A function that generates a playlist based on the prompt.
 * - AuraPlaylistInput - The input type for the generateAuraPlaylist function.
 * - AuraPlaylistOutput - The return type for the generateAuraPlaylist function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AuraPlaylistInputSchema = z.object({
  prompt: z.string().describe('A text prompt describing the desired music.'),
});
export type AuraPlaylistInput = z.infer<typeof AuraPlaylistInputSchema>;

const AuraPlaylistOutputSchema = z.object({
  trackIDs: z
    .array(z.string())
    .describe('An array of track IDs that match the prompt.'),
});
export type AuraPlaylistOutput = z.infer<typeof AuraPlaylistOutputSchema>;

export async function generateAuraPlaylist(
  input: AuraPlaylistInput
): Promise<AuraPlaylistOutput> {
  return generateAuraPlaylistFlow(input);
}

const prompt = ai.definePrompt({
  name: 'auraPlaylistPrompt',
  input: {schema: AuraPlaylistInputSchema},
  output: {schema: AuraPlaylistOutputSchema},
  prompt: `You are a playlist curator. Generate a playlist of track IDs based on the following prompt: {{{prompt}}}. Return only a JSON array of trackIDs.`,
});

const generateAuraPlaylistFlow = ai.defineFlow(
  {
    name: 'generateAuraPlaylistFlow',
    inputSchema: AuraPlaylistInputSchema,
    outputSchema: AuraPlaylistOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
