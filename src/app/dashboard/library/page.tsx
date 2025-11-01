import PlaylistCard from "@/components/PlaylistCard";
import TrackListItem from "@/components/TrackListItem";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { artists, playlists, tracks } from "@/lib/data";
import Link from "next/link";

export default function LibraryPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-headline text-4xl font-bold">Your Library</h1>
      <Tabs defaultValue="playlists" className="w-full">
        <TabsList>
          <TabsTrigger value="playlists">Playlists</TabsTrigger>
          <TabsTrigger value="artists">Artists</TabsTrigger>
          <TabsTrigger value="liked">Liked Songs</TabsTrigger>
        </TabsList>
        <TabsContent value="playlists" className="mt-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {playlists.map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="artists" className="mt-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {artists.map((artist) => (
                  <Link key={artist.id} href="#" className="group flex flex-col items-center gap-2 text-center">
                    <Avatar className="h-32 w-32 border-2 border-transparent group-hover:border-primary transition-colors">
                        <AvatarImage src={artist.profilePhotoURL} data-ai-hint="artist portrait" />
                        <AvatarFallback>{artist.artistName.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <p className="font-semibold truncate w-full">{artist.artistName}</p>
                  </Link>
              ))}
            </div>
        </TabsContent>
        <TabsContent value="liked" className="mt-6">
          <Card>
            <CardContent className="p-4 space-y-2">
              {tracks.map((track) => (
                <TrackListItem key={track.id} track={track} />
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
