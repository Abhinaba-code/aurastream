"use server";

import { generateAuraPlaylist } from "@/ai/flows/aura-playlist-generation";
import { generatePlaylistCoverArt } from "@/ai/flows/generative-ai-cover-art";
import { z } from "zod";

const auraPlaylistSchema = z.object({
  prompt: z.string().min(3, "Prompt must be at least 3 characters long."),
});

export async function handleAuraPlaylist(prevState: any, formData: FormData) {
  const validatedFields = auraPlaylistSchema.safeParse({
    prompt: formData.get("prompt"),
  });

  if (!validatedFields.success) {
    return {
      message: "Invalid prompt. Please try again.",
      error: true,
      data: null,
    };
  }

  try {
    const result = await generateAuraPlaylist({ prompt: validatedFields.data.prompt });
    // In a real app, you would fetch track details using these IDs
    const trackIds = result.trackIDs.slice(0, 5); // Limit to 5 for demo
    return {
      message: "Playlist generated!",
      error: false,
      data: trackIds,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "Failed to generate playlist. Please try again later.",
      error: true,
      data: null,
    };
  }
}

const coverArtSchema = z.object({
  title: z.string().min(1, "Title is required."),
  description: z.string().min(1, "Description is required."),
});

export async function handleCoverArtGeneration(prevState: any, formData: FormData) {
    const validatedFields = coverArtSchema.safeParse({
        title: formData.get("title"),
        description: formData.get("description"),
    });

    if (!validatedFields.success) {
        return {
            message: "Title and description are required.",
            error: true,
            data: null,
        };
    }

    try {
        const result = await generatePlaylistCoverArt(validatedFields.data);
        return {
            message: "Cover art generated!",
            error: false,
            data: result.coverArtURL,
        };
    } catch (error) {
        console.error(error);
        return {
            message: "Failed to generate cover art. Please try again.",
            error: true,
            data: null,
        };
    }
}
