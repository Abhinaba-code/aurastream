import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { getTrackById } from "@/lib/data";
import { MicVocal, Waves, Drum, GitBranch } from "lucide-react";
import Image from "next/image";

export default function StudioPage() {
    const track = getTrackById('track5');

    if (!track) return null;

    const stems = [
        { name: "Vocals", icon: MicVocal, value: 80 },
        { name: "Drums", icon: Drum, value: 100 },
        { name: "Bass", icon: Waves, value: 90 },
        { name: "Melody", icon: GitBranch, value: 70 },
    ];

    return (
        <div className="space-y-8 flex flex-col items-center">
            <div>
                <h1 className="font-headline text-4xl font-bold text-center">Studio (Reverb)</h1>
                <p className="text-muted-foreground text-center">Deconstruct and play with your favorite tracks.</p>
            </div>

            <Card className="w-full max-w-2xl">
                <CardHeader>
                    <div className="flex flex-col sm:flex-row gap-6 items-center">
                        <Image src={track.coverArtURL} alt={track.title} width={120} height={120} className="rounded-lg shadow-md" data-ai-hint="song cover" />
                        <div className="text-center sm:text-left">
                            <CardTitle className="font-headline text-3xl">{track.title}</CardTitle>
                            <CardDescription className="text-lg">{track.artistName}</CardDescription>
                            <p className="text-sm text-primary mt-2">Interactive stems available</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-8 pt-6">
                    {stems.map((stem) => (
                        <div key={stem.name} className="grid grid-cols-4 items-center gap-4">
                           <div className="col-span-1 flex items-center gap-2">
                                <stem.icon className="h-5 w-5 text-muted-foreground" />
                                <Label htmlFor={stem.name.toLowerCase()}>{stem.name}</Label>
                            </div>
                           <div className="col-span-3">
                            <Slider id={stem.name.toLowerCase()} defaultValue={[stem.value]} max={100} step={1} />
                           </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
}
