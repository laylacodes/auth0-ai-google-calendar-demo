import './globals.css';
import { DM_Sans, DM_Mono } from 'next/font/google';
import Image from 'next/image';
import { Github } from 'lucide-react';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { ActiveLink } from '@/components/navbar';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
import UserButton from '@/components/auth0/user-button';
import { auth0 } from '@/lib/auth0';

const dmSans = DM_Sans({ weight: ['300', '400', '500', '600'], subsets: ['latin'] });

const TITLE = 'Gmail AI Agent — Built by @pilatesdev';
const DESCRIPTION = 'An AI agent that reads your Gmail securely using Auth0 Token Vault. Built by Layla Massey.';

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await auth0.getSession();
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>{TITLE}</title>
        <link rel="shortcut icon" type="image/svg+xml" href="/images/favicon.png" />
        <meta name="description" content={DESCRIPTION} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content="/images/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content="/images/og-image.png" />
      </head>
      <body className={dmSans.className}>
        <NuqsAdapter>
          <div className="grid grid-rows-[auto,1fr] h-[100dvh] bg-[hsl(30,20%,97%)]">
            {/* Navbar */}
            <div className="grid grid-cols-[1fr,auto] gap-2 px-6 py-3 bg-white border-b border-[hsl(30,15%,88%)] shadow-sm">
              <div className="flex gap-6 items-center">
                <a href="/" className="flex items-center gap-2 group">
                  <div className="w-8 h-8 rounded-full bg-[hsl(10,85%,62%)] flex items-center justify-center text-white text-sm font-semibold">
                    L
                  </div>
                  <span className="font-semibold text-[hsl(20,15%,15%)] text-lg tracking-tight">
                    Gmail Agent
                  </span>
                </a>
                <nav className="flex gap-1">
                  <ActiveLink href="/">Chat</ActiveLink>
                  <ActiveLink href="/documents">Documents</ActiveLink>
                </nav>
              </div>
              <div className="flex items-center gap-3">
                {session && (
                  <div className="flex items-center gap-2 text-[hsl(20,15%,15%)]">
                    <UserButton user={session?.user!} logoutUrl="/auth/logout" />
                  </div>
                )}
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="border-[hsl(30,15%,88%)] text-[hsl(20,10%,45%)] hover:text-[hsl(10,85%,62%)] hover:border-[hsl(10,85%,62%)] transition-colors"
                >
                  <a href="https://github.com/laylaelwakhi" target="_blank">
                    <Github className="size-3.5" />
                    <span className="ml-1.5">GitHub</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* Main content */}
            <div className="relative grid">
              <div className="absolute inset-0">{children}</div>
            </div>
          </div>
          <Toaster richColors />
        </NuqsAdapter>
      </body>
    </html>
  );
}