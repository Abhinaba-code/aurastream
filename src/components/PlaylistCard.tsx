import Link from "next/link";
import Image from "next/image";
import type { Playlist } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Music } from "lucide-react";

export default function PlaylistCard({ playlist }: { playlist: Playlist }) {
  return (
    <Link href={`/dashboard/playlists/${playlist.id}`} className="group">
      <Card className="overflow-hidden transition-all hover:shadow-lg hover:bg-card/80">
        <CardContent className="p-0">
          <div className="relative aspect-square">
            <Image
              src={playlist.coverArtURL}
              alt={`Cover art for ${playlist.title}`}
              fill
              className="object-cover transition-transform group-hover:scale-105"
              data-ai-hint="playlist cover"
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
          <div className="p-4">
            <h3 className="font-headline font-semibold truncate">{playlist.title}</h3>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <Music className="h-4 w-4" />
              {playlist.trackIDs.length} tracks
            </p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
