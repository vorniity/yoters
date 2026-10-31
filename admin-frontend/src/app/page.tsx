'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { ShieldCheck, Loader2 } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const { user, token, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading) {
      if (token && user?.role === 'OWNER') {
        router.replace('/dashboard');
      } else {
        router.replace('/login');
      }
    }
  }, [isLoading, token, user, router]);

  return (
    <div className="min-h-screen bg-[#07090e] bg-grid-pattern flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="glass-card p-8 rounded-2xl flex flex-col items-center max-w-sm w-full text-center border border-white/10 shadow-2xl relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-500 p-0.5 mb-4 shadow-lg shadow-indigo-500/25">
          <div className="w-full h-full bg-[#0d121e] rounded-[14px] flex items-center justify-center">
            <ShieldCheck className="w-7 h-7 text-indigo-400" />
          </div>
        </div>

        <h1 className="text-xl font-bold tracking-tight text-white mb-1">
          Yoters Admin
        </h1>
        <p className="text-xs text-indigo-300/70 font-mono tracking-wider mb-6">
          admin.yoters.site
        </p>

        <div className="flex items-center gap-3 text-sm text-slate-400">
          <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
          <span>Verifying security credentials...</span>
        </div>
      </div>
    </div>
  );
}
