import { getPlaylistById, getTrackById, Track } from "@/lib/data";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Play, Share2, Plus, Edit } from "lucide-react";
import TrackListItem from "@/components/TrackListItem";
import { CoverArtGenerator } from "@/components/CoverArtGenerator";

export default function PlaylistPage({ params }: { params: { id: string } }) {
  const playlist = getPlaylistById(params.id);

  if (!playlist) {
    notFound();
  }

  const playlistTracks: Track[] = playlist.trackIDs
    .map((id) => getTrackById(id))
    .filter((t): t is Track => !!t);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="w-full md:w-1/3 lg:w-1/4 shrink-0">
          <Image
            src={playlist.coverArtURL}
            alt={`Cover for ${playlist.title}`}
            width={400}
            height={400}
            className="rounded-lg aspect-square object-cover w-full shadow-lg"
            data-ai-hint="playlist cover"
          />
        </div>
        <div className="flex-grow space-y-4">
          <p className="text-sm font-semibold uppercase text-muted-foreground">Playlist</p>
          <h1 className="font-headline text-5xl lg:text-7xl font-bold break-words">{playlist.title}</h1>
          <p className="text-muted-foreground">{playlist.description}</p>
          <p className="text-sm">Created by <span className="font-semibold text-foreground">You</span> &bull; {playlist.trackIDs.length} songs</p>
          <div className="flex items-center gap-2 pt-4">
            <Button size="lg">
              <Play className="mr-2 h-5 w-5 fill-background" /> Play
            </Button>
            <Button variant="outline" size="icon"><Share2 className="h-5 w-5" /></Button>
            <Button variant="outline" size="icon"><Plus className="h-5 w-5" /></Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-2">
            {playlistTracks.map(track => (
                <TrackListItem key={track.id} track={track} showAddButton={true} />
            ))}
        </div>
        <div className="lg:col-span-1">
            <CoverArtGenerator playlist={playlist} />
        </div>
      </div>
    </div>
  );
}
