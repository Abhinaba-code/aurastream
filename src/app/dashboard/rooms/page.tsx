import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getTrackById, playlists } from "@/lib/data";
import { Headphones, Plus, Users, Send } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const rooms = playlists.map((p, i) => ({
  ...p,
  id: `room${i + 1}`,
  name: `${p.title} Room`,
  host: "Abhinab",
  listeners: Math.floor(Math.random() * 50) + 2,
  currentTrackId: p.trackIDs[0],
}));

export default function AuraRoomsPage() {
  const activeRoom = rooms[0];
  const currentTrack = getTrackById(activeRoom.currentTrackId);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-4xl font-bold">Aura Rooms (Echo)</h1>
        <p className="text-muted-foreground">Listen together, in real-time.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="font-headline text-2xl font-semibold">Active Public Rooms</h2>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Create Room
                </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rooms.map((room) => (
                <Link key={room.id} href="#">
                <Card className="hover:bg-secondary/50 transition-colors">
                    <CardHeader>
                    <CardTitle className="truncate">{room.name}</CardTitle>
                    <CardDescription>Hosted by {room.host}</CardDescription>
                    </CardHeader>
                    <CardFooter className="flex justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span>{room.listeners} listeners</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Headphones className="h-4 w-4" />
                        <span>{getTrackById(room.currentTrackId)?.title}</span>
                    </div>
                    </CardFooter>
                </Card>
                </Link>
            ))}
            </div>
        </div>

        <div className="lg:col-span-1">
            <h2 className="font-headline text-2xl font-semibold mb-6">Now in: {activeRoom.name}</h2>
            <Card>
                <CardContent className="p-4">
                    {currentTrack && (
                         <div className="flex gap-4">
                            <Image src={currentTrack.coverArtURL} alt={currentTrack.title} width={80} height={80} className="rounded-md" data-ai-hint="song cover" />
                            <div>
                                <p className="font-semibold">{currentTrack.title}</p>
                                <p className="text-sm text-muted-foreground">{currentTrack.artistName}</p>
                                <p className="text-xs text-primary mt-1">Playing for {activeRoom.listeners} people</p>
                            </div>
                        </div>
                    )}
                </CardContent>
                <Separator />
                <CardHeader>
                    <CardTitle className="text-lg">Live Reactions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 h-64 overflow-y-auto">
                    <div className="flex items-start gap-3">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src="https://picsum.photos/seed/user2/32/32" />
                            <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="text-sm font-semibold">Jane Doe <span className="text-xs text-muted-foreground ml-1">@ 1:32</span></p>
                            <p className="text-sm bg-secondary p-2 rounded-lg mt-1">This drop! 🔥</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-3">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src="https://picsum.photos/seed/user3/32/32" />
                            <AvatarFallback>SM</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="text-sm font-semibold">Sam Smith <span className="text-xs text-muted-foreground ml-1">@ 2:05</span></p>
                            <p className="text-sm bg-secondary p-2 rounded-lg mt-1">Vibes are immaculate</p>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="pt-4 border-t">
                    <div className="relative w-full">
                        <Input placeholder="Send a reaction..." className="pr-10" />
                        <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                </CardFooter>
            </Card>
        </div>
      </div>
    </div>
  );
}
