"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Home, Library, ListMusic, MicVocal, Radio, Settings, User, Waves, Info } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { playlists } from "@/lib/data";

export default function AppSidebar() {
  const pathname = usePathname();
  
  const isActive = (path: string) => pathname === path;

  return (
    <Sidebar collapsible="icon" variant="sidebar" className="border-r">
      <SidebarHeader className="flex items-center justify-between p-2">
        <Link href="/dashboard" className="flex items-center gap-2 px-2">
          <Waves className="h-7 w-7 text-primary" />
          <span className="font-headline text-xl font-bold">AuraStream</span>
        </Link>
        <SidebarTrigger className="hidden md:flex" />
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive("/dashboard")}>
              <Link href="/dashboard">
                <Home />
                <span>Home</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive("/dashboard/library")}>
              <Link href="/dashboard/library">
                <Library />
                <span>Library</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive("/dashboard/rooms")}>
              <Link href="/dashboard/rooms">
                <Radio />
                <span>Aura Rooms</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={isActive("/dashboard/studio")}>
              <Link href="/dashboard/studio">
                <MicVocal />
                <span>Studio</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        
        <SidebarGroup className="mt-4">
            <SidebarGroupLabel>My Playlists</SidebarGroupLabel>
            <SidebarMenu>
                {playlists.slice(0, 4).map(playlist => (
                    <SidebarMenuItem key={playlist.id}>
                        <SidebarMenuButton asChild size="sm" isActive={pathname.startsWith(`/dashboard/playlists/${playlist.id}`)}>
                            <Link href={`/dashboard/playlists/${playlist.id}`}>
                                <ListMusic />
                                <span>{playlist.title}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-2">
         <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isActive("/about")}>
                    <Link href="/about">
                        <Info />
                        <span>About</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton>
                    <Settings />
                    <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
         </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
