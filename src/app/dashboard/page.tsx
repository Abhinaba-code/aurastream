import { AuraPrompt } from "@/components/AuraPrompt";
import PlaylistCard from "@/components/PlaylistCard";
import TrackListItem from "@/components/TrackListItem";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { playlists, tracks, artists } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold">Welcome back, Abhinab</h1>
        <p className="text-muted-foreground">Here's what's new in your AuraStream.</p>
      </div>
      
      <AuraPrompt />

      <section className="space-y-4">
        <h2 className="font-headline text-2xl font-semibold">Made For You</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {playlists.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      </section>

      <Separator />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="space-y-4">
          <h2 className="font-headline text-2xl font-semibold">Recently Played</h2>
          <Card>
            <CardContent className="p-4 space-y-2">
              {tracks.slice(0, 5).map((track) => (
                <TrackListItem key={track.id} track={track} />
              ))}
            </CardContent>
          </Card>
        </section>

        <section className="space-y-4">
          <h2 className="font-headline text-2xl font-semibold">Popular Artists</h2>
          <Card>
            <CardContent className="p-4 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {artists.map((artist) => (
                <Link key={artist.id} href="#" className="group flex flex-col items-center gap-2 text-center">
                   <Avatar className="h-24 w-24 border-2 border-transparent group-hover:border-primary transition-colors">
                     <AvatarImage src={artist.profilePhotoURL} data-ai-hint="artist portrait" />
                     <AvatarFallback>{artist.artistName.substring(0, 2)}</AvatarFallback>
                   </Avatar>
                   <p className="font-semibold text-sm truncate w-full">{artist.artistName}</p>
                </Link>
              ))}
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
