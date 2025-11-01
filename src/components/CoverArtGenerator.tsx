"use client";

import { useFormStatus } from "react-dom";
import { useActionState } from "react";
import { handleCoverArtGeneration } from "@/app/actions";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Bot, Image as ImageIcon, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Playlist } from "@/lib/data";

const initialState = {
  message: "",
  error: false,
  data: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="animate-spin" /> : <><ImageIcon className="mr-2" /> Generate Cover Art</>}
    </Button>
  );
}

export function CoverArtGenerator({ playlist }: { playlist: Playlist }) {
  const [state, formAction] = useActionState(handleCoverArtGeneration, initialState);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (state.data) {
      setGeneratedImage(state.data as string);
    }
  }, [state.data]);

  useEffect(() => {
    if (titleRef.current) titleRef.current.value = playlist.title;
    if (descriptionRef.current) descriptionRef.current.value = playlist.description;
  }, [playlist]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Vibe - AI Cover Art</CardTitle>
        <CardDescription>Generate a unique cover for your playlist using AI.</CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Playlist Title</Label>
            <Input id="title" name="title" ref={titleRef} defaultValue={playlist.title} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" ref={descriptionRef} defaultValue={playlist.description} />
          </div>
          {generatedImage && (
            <div className="space-y-2">
              <Label>Generated Image</Label>
              <div className="aspect-square w-full overflow-hidden rounded-md border">
                <Image src={generatedImage} alt="AI generated cover art" width={400} height={400} className="object-cover" />
              </div>
            </div>
          )}
          {state.error && (
            <Alert variant="destructive">
              <Bot className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
