import { LogIn } from 'lucide-react';
import { ChatWindow } from '@/components/chat-window';
import { Button } from '@/components/ui/button';
import { auth0 } from '@/lib/auth0';

export default async function Home() {
  const session = await auth0.getSession();

  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8 px-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-full bg-[hsl(10,85%,62%)] flex items-center justify-center text-white text-2xl font-semibold mx-auto mb-6">
            L
          </div>
          <h1 className="text-3xl font-semibold text-[hsl(20,15%,15%)] mb-3 tracking-tight">
            Gmail AI Agent
          </h1>
          <p className="text-[hsl(20,10%,45%)] text-base leading-relaxed mb-2">
            An AI agent that reads your Gmail securely — no hardcoded credentials, no exposed API keys.
          </p>
          <p className="text-[hsl(20,10%,55%)] text-sm mb-8">
            Powered by Auth0 Token Vault · Built by{' '}
            <a
              href="https://x.com/pilatesdev"
              target="_blank"
              className="text-[hsl(10,85%,62%)] hover:underline"
            >
              @pilatesdev
            </a>
          </p>
          <Button
            asChild
            className="bg-[hsl(10,85%,62%)] hover:bg-[hsl(10,85%,55%)] text-white px-8 py-2.5 rounded-full font-medium transition-colors"
          >
            <a href="/auth/login" className="flex items-center gap-2">
              <LogIn className="w-4 h-4" />
              <span>Sign in to get started</span>
            </a>
          </Button>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl w-full mt-4">
          {[
            {
              icon: '🔐',
              title: 'Secure by default',
              desc: 'Auth0 Token Vault manages your Google OAuth tokens — your agent never touches raw credentials.',
            },
            {
              icon: '📬',
              title: 'Read your Gmail',
              desc: 'Ask natural language questions about your inbox and get back clean, summarized answers.',
            },
            {
              icon: '⚡',
              title: 'Built with LangGraph',
              desc: 'A stateful AI agent that can interrupt flows for user authorization, then resume seamlessly.',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-xl border border-[hsl(30,15%,88%)] p-5 shadow-sm"
            >
              <div className="text-2xl mb-3">{card.icon}</div>
              <h3 className="font-semibold text-[hsl(20,15%,15%)] text-sm mb-1.5">{card.title}</h3>
              <p className="text-[hsl(20,10%,50%)] text-xs leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const InfoCard = (
    <div className="max-w-xl mx-auto px-4 pt-12">
      <div className="bg-white rounded-2xl border border-[hsl(30,15%,88%)] shadow-sm p-8 text-center">
        <div className="text-4xl mb-4">📬</div>
        <h2 className="text-xl font-semibold text-[hsl(20,15%,15%)] mb-2 tracking-tight">
          Hey {session?.user?.given_name || session?.user?.name}! Ask me about your Gmail.
        </h2>
        <p className="text-[hsl(20,10%,50%)] text-sm leading-relaxed mb-6">
          I can search your inbox, summarize emails, find receipts, surface threads waiting on your reply, and more.
          Your Gmail is accessed securely through Auth0 Token Vault — I never see your password or store your tokens.
        </p>
        <div className="grid grid-cols-2 gap-2 text-left">
          {[
            '"Search my Gmail for emails from today"',
            '"Find any unread emails from this week"',
            '"Do I have any emails about interviews?"',
            '"Find receipts or order confirmations"',
          ].map((prompt) => (
            <div
              key={prompt}
              className="bg-[hsl(30,20%,97%)] rounded-lg border border-[hsl(30,15%,88%)] px-3 py-2 text-xs text-[hsl(20,10%,45%)] italic"
            >
              {prompt}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <ChatWindow
      endpoint={`${process.env.APP_BASE_URL}/api/chat`}
      emoji="📬"
      placeholder={`Ask me about your Gmail...`}
      emptyStateComponent={InfoCard}
    />
  );
}