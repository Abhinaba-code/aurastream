"use client";

import { useFormStatus } from "react-dom";
import { useActionState } from "react";
import { handleAuraPlaylist } from "@/app/actions";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ArrowRight, Bot, Loader2, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { getTrackById } from "@/lib/data";
import TrackListItem from "./TrackListItem";

const initialState = {
  message: "",
  error: false,
  data: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="absolute right-1 top-1/2 -translate-y-1/2 h-[calc(100%-0.5rem)]">
      {pending ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        <>
          <span className="hidden sm:inline">Generate</span>
          <ArrowRight className="h-5 w-5 sm:hidden" />
        </>
      )}
    </Button>
  );
}

export function AuraPrompt() {
  const [state, formAction] = useActionState(handleAuraPlaylist, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.error) {
        toast({
          variant: "destructive",
          title: "Generation Failed",
          description: state.message,
        });
      } else {
        toast({
          title: "Playlist Ready!",
          description: "Your new Aura playlist has been created.",
        });
        formRef.current?.reset();
      }
    }
  }, [state, toast]);

  return (
    <div className="w-full space-y-4">
      <div className="relative isolate overflow-hidden rounded-lg bg-primary/10 p-6 shadow-lg sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6">
            <Sparkles className="h-10 w-10 shrink-0 text-primary" />
            <div>
                <h2 className="font-headline text-2xl font-bold text-foreground">
                Craft Your Aura
                </h2>
                <p className="mt-1 text-muted-foreground">
                Describe a mood, an activity, or a vibe. Let AI create the perfect
                soundtrack for your moment.
                </p>
            </div>
        </div>
        <form action={formAction} ref={formRef} className="mt-6">
          <div className="relative">
            <Input
              type="text"
              name="prompt"
              placeholder='e.g., "Music for a rainy afternoon coding session"'
              className="h-14 w-full pr-28 sm:pr-32 text-base"
              required
            />
            <SubmitButton />
          </div>
        </form>
         <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-48 -left-20 -z-10 transform-gpu blur-3xl"
        >
            <div
                style={{
                    clipPath:
                        'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                }}
                className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-accent to-primary opacity-20"
            />
        </div>
      </div>
      
      {state.data && (
        <div className="mt-6">
            <Alert>
                <Bot className="h-4 w-4" />
                <AlertTitle className="font-headline">Your AI Generated Playlist</AlertTitle>
                <AlertDescription>
                    <div className="mt-4 space-y-2">
                        {(state.data as string[]).map((trackId, index) => {
                            const track = getTrackById(trackId) ?? getTrackById(`track${(index % 8) + 1}`);
                            if (!track) return null;
                            return <TrackListItem key={track.id} track={track} />;
                        })}
                    </div>
                </AlertDescription>
            </Alert>
        </div>
      )}
    </div>
  );
}
