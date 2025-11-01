'use server';
/**
 * @fileOverview Generates cover art for a playlist based on its title and description.
 *
 * - generatePlaylistCoverArt - A function that generates cover art for a playlist.
 * - GeneratePlaylistCoverArtInput - The input type for the generatePlaylistCoverArt function.
 * - GeneratePlaylistCoverArtOutput - The return type for the generatePlaylistCoverArt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePlaylistCoverArtInputSchema = z.object({
  title: z.string().describe('The title of the playlist.'),
  description: z.string().describe('The description of the playlist.'),
});
export type GeneratePlaylistCoverArtInput = z.infer<typeof GeneratePlaylistCoverArtInputSchema>;

const GeneratePlaylistCoverArtOutputSchema = z.object({
  coverArtURL: z.string().describe('The URL of the generated cover art image.'),
});
export type GeneratePlaylistCoverArtOutput = z.infer<typeof GeneratePlaylistCoverArtOutputSchema>;

export async function generatePlaylistCoverArt(
  input: GeneratePlaylistCoverArtInput
): Promise<GeneratePlaylistCoverArtOutput> {
  return generatePlaylistCoverArtFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePlaylistCoverArtPrompt',
  input: {schema: GeneratePlaylistCoverArtInputSchema},
  output: {schema: GeneratePlaylistCoverArtOutputSchema},
  prompt: `Generate cover art for a playlist with the following title and description:

Title: {{{title}}}
Description: {{{description}}}

Return the URL of the generated image, suitable for use as a playlist cover.  The image should reflect the mood and theme described in the title and description.

Ensure the URL links to a visually appealing image. Enforce that the URL is a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'.`,
});

const generatePlaylistCoverArtFlow = ai.defineFlow(
  {
    name: 'generatePlaylistCoverArtFlow',
    inputSchema: GeneratePlaylistCoverArtInputSchema,
    outputSchema: GeneratePlaylistCoverArtOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate cover art for a playlist with the following title and description:\n\nTitle: ${input.title}\nDescription: ${input.description}`,
    });

    if (!media || !media.url) {
      throw new Error('Failed to generate cover art.');
    }
    return {coverArtURL: media.url};
  }
);
