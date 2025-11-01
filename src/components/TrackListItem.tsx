import Image from "next/image";
import type { Track } from "@/lib/data";
import { Button } from "./ui/button";
import { Play, Plus } from "lucide-react";

function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

export default function TrackListItem({ track, showAddButton = false }: { track: Track, showAddButton?: boolean }) {
  return (
    <div className="group flex items-center gap-4 rounded-md p-2 hover:bg-secondary/50">
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md">
        <Image
          src={track.coverArtURL}
          alt={`Cover for ${track.title}`}
          width={48}
          height={48}
          className="object-cover"
          data-ai-hint="song cover"
        />
        <Button size="icon" variant="ghost" className="absolute inset-0 h-full w-full bg-black/40 opacity-0 group-hover:opacity-100">
            <Play className="h-5 w-5 fill-white text-white" />
        </Button>
      </div>
      <div className="flex-grow">
        <p className="font-semibold truncate">{track.title}</p>
        <p className="text-sm text-muted-foreground">{track.artistName}</p>
      </div>
      <div className="hidden text-sm text-muted-foreground md:block">
        {formatDuration(track.duration)}
      </div>
      {showAddButton && (
        <Button variant="ghost" size="icon" className="shrink-0">
            <Plus className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}
