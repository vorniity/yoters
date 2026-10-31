'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { YotersLogo } from '@/components/brand/YotersLogo';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  CheckCircle2,
  ShieldAlert,
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login, token, user, isLoading: authLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loginSuccess, setLoginSuccess] = useState(false);

  useEffect(() => {
    if (!authLoading && token && user?.role === 'OWNER') {
      router.replace('/dashboard');
    }
  }, [authLoading, token, user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email || !password) {
      setErrorMessage('Please provide both your email and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await login(email, password);

      if (result.success) {
        setLoginSuccess(true);
        setTimeout(() => {
          router.push('/dashboard');
        }, 500);
      } else {
        setErrorMessage(result.error || 'Authentication failed. Please verify credentials.');
      }
    } catch {
      setErrorMessage('Network error connecting to API server at http://localhost:4000');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0e1219] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Dark food photography style background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(25,32,45,0.7)_0%,#090c12_100%)] pointer-events-none" />

      {/* Ambient food imagery vignettes */}
      <div className="absolute -top-16 -left-16 w-72 h-72 rounded-full overflow-hidden opacity-30 blur-sm pointer-events-none hidden md:block">
        <img
          src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80"
          alt="Salad"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute -bottom-16 -left-16 w-80 h-80 rounded-full overflow-hidden opacity-30 blur-sm pointer-events-none hidden md:block">
        <img
          src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80"
          alt="Pizza"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full overflow-hidden opacity-30 blur-sm pointer-events-none hidden md:block">
        <img
          src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=500&q=80"
          alt="Ramen"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute -bottom-16 -right-16 w-72 h-72 rounded-full overflow-hidden opacity-30 blur-sm pointer-events-none hidden md:block">
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=500&q=80"
          alt="Restaurant dish"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Crisp White Card matching Reference Image */}
      <div className="relative z-10 w-full max-w-[420px] bg-white rounded-2xl shadow-2xl p-8 text-slate-800 border border-slate-100">
        {/* Brand Logo Header */}
        <div className="flex flex-col items-center text-center">
          <YotersLogo size="lg" showTagline={true} darkTagline={true} />

          <h1 className="text-2xl font-bold text-slate-900 mt-6 tracking-tight">
            Welcome Back
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Sign in to your Yoters Control Center
          </p>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
            <p className="leading-snug">{errorMessage}</p>
          </div>
        )}

        {/* Success Alert */}
        {loginSuccess && (
          <div className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <p className="font-medium">Authenticated! Redirecting to Dashboard...</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {/* Email Input */}
          <div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#ff334b] focus:ring-1 focus:ring-[#ff334b] transition-all"
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full pl-10 pr-10 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#ff334b] focus:ring-1 focus:ring-[#ff334b] transition-all font-mono"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Remember me & Forgot Password */}
          <div className="flex items-center justify-between text-xs pt-0.5">
            <label className="flex items-center gap-2 cursor-pointer text-slate-600 select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-[#ff334b] focus:ring-[#ff334b] cursor-pointer accent-[#ff334b]"
              />
              <span>Remember me</span>
            </label>

            <button
              type="button"
              onClick={() => alert('For password reset, please contact system admin at admin.yoters.site')}
              className="text-[#ff334b] hover:underline font-medium cursor-pointer"
            >
              Forgot password?
            </button>
          </div>

          {/* Red Submit Button matching reference */}
          <button
            type="submit"
            disabled={isSubmitting || loginSuccess}
            className="w-full mt-3 py-3 px-4 rounded-xl font-bold text-sm text-white bg-[#ff334b] hover:bg-[#e0283f] focus:outline-none focus:ring-2 focus:ring-[#ff334b]/40 shadow-lg shadow-red-500/25 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Signing In...</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer Note matching reference image */}
        <div className="mt-8 pt-4 border-t border-slate-100 text-center">
          <p className="text-[11px] text-slate-400">
            Only authorized personnel can access this portal.
          </p>
        </div>
      </div>
    </div>
  );
}
