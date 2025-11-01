import { Waves } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center space-y-6">
        <div className="inline-block">
          <Link href="/dashboard" className="flex items-center gap-2 text-foreground">
            <Waves className="h-12 w-12 text-primary" />
            <h1 className="font-headline text-5xl font-bold">AuraStream</h1>
          </Link>
        </div>
        <p className="text-lg text-muted-foreground">
          A new vision for music.
        </p>
        <div className="text-muted-foreground">
          <p>Developed by Abhinab Roy Pradhan.</p>
          <p>For inquiries, contact: <a href="mailto:abhinabapradhan@gmail.com" className="text-primary hover:underline">abhinabapradhan@gmail.com</a></p>
        </div>
      </div>
    </div>
  );
}
