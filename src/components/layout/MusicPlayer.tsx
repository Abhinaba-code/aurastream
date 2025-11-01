"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, SkipBack, SkipForward, Volume1, Volume2, VolumeX, Heart, ListMusic } from "lucide-react";
import { useState } from "react";
import { getTrackById } from "@/lib/data";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(50);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(30);

  const currentTrack = getTrackById('track1');

  if (!currentTrack) {
    return null;
  }

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0]);
    if (value[0] === 0) {
      setIsMuted(true);
    } else if (isMuted) {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    setVolume(isMuted ? 50 : 0);
  };

  const VolumeIcon = isMuted || volume === 0 ? VolumeX : volume < 50 ? Volume1 : Volume2;
  
  const formatTime = (percentage: number) => {
    const totalSeconds = currentTrack.duration;
    const currentSeconds = Math.floor((totalSeconds * percentage) / 100);
    const minutes = Math.floor(currentSeconds / 60);
    const seconds = currentSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-20 h-[90px] border-t bg-background/80 p-4 backdrop-blur-md">
      <div className="grid h-full grid-cols-3 items-center">
        {/* Track Info */}
        <div className="flex items-center gap-4">
          <Image
            src={currentTrack.coverArtURL}
            alt={currentTrack.title}
            width={58}
            height={58}
            className="rounded-md"
            data-ai-hint="song cover"
          />
          <div>
            <p className="font-semibold">{currentTrack.title}</p>
            <p className="text-sm text-muted-foreground">{currentTrack.artistName}</p>
          </div>
          <Button variant="ghost" size="icon" className="ml-2 hidden sm:inline-flex">
            <Heart className="h-5 w-5" />
          </Button>
        </div>

        {/* Player Controls */}
        <div className="flex flex-col items-center justify-center gap-2">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <SkipBack className="h-5 w-5" />
            </Button>
            <Button size="icon" className="h-10 w-10 rounded-full" onClick={togglePlay}>
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </Button>
            <Button variant="ghost" size="icon">
              <SkipForward className="h-5 w-5" />
            </Button>
          </div>
          <div className="flex w-full max-w-xs items-center gap-2 text-xs text-muted-foreground">
            <span>{formatTime(progress)}</span>
            <Slider
              defaultValue={[progress]}
              max={100}
              step={1}
              onValueChange={(val) => setProgress(val[0])}
            />
            <span>{formatTime(100)}</span>
          </div>
        </div>

        {/* Volume & Queue Controls */}
        <div className="flex items-center justify-end gap-4">
          <Button variant="ghost" size="icon" className="hidden sm:inline-flex">
            <ListMusic className="h-5 w-5" />
          </Button>
          <div className="flex w-32 items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggleMute}>
              <VolumeIcon className="h-5 w-5" />
            </Button>
            <Slider
              value={[isMuted ? 0 : volume]}
              max={100}
              step={1}
              onValueChange={handleVolumeChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
