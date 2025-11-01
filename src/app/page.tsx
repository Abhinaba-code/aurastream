import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Chrome, Waves } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 -z-10"></div>
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex items-center justify-center gap-2">
            <Waves className="h-8 w-8 text-primary" />
            <h1 className="font-headline text-3xl font-bold">AuraStream</h1>
          </div>
          <CardTitle className="font-headline text-2xl">Welcome Back</CardTitle>
          <CardDescription>Interactive and adaptive listening.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <Link href="/dashboard" passHref>
              <Button className="w-full" size="lg">
                Sign in with Email
              </Button>
            </Link>
            <Button variant="secondary" className="w-full" size="lg">
              <Chrome className="mr-2 h-5 w-5" />
              Sign in with Google
            </Button>
          </div>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">
                Or continue to the app
              </span>
            </div>
          </div>
          <Link href="/dashboard" passHref>
            <Button variant="outline" className="w-full" size="lg">
              Explore as Guest
            </Button>
          </Link>
          <p className="px-8 text-center text-sm text-muted-foreground">
            By signing in, you agree to our{' '}
            <Link
              href="/about"
              className="underline underline-offset-4 hover:text-primary"
            >
              Terms of Service
            </Link>
            .
          </p>
        </CardContent>
      </Card>
      <footer className="absolute bottom-4 text-center text-sm text-muted-foreground">
        A project by Abhinab Roy Pradhan.
      </footer>
    </div>
  );
}
