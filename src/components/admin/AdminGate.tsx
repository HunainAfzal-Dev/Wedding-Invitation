"use client";

import { motion } from "framer-motion";
import { ArrowRight, KeyRound, Loader2, Mail, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { EDITORIAL_EASE } from "@/lib/motion";
import { loginAdmin } from "@/lib/wedding-service";
import { MonogramCrest } from "../MonogramCrest";

interface AdminGateProps {
  monogram: string;
  onAuthenticated: () => void;
}

export function AdminGate({ monogram, onAuthenticated }: AdminGateProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password) {
      setError("Please enter both username/email and password.");
      return;
    }

    setLoading(true);
    try {
      const ok = await loginAdmin(username.trim(), password);
      if (ok) {
        onAuthenticated();
      } else {
        setError("Invalid credentials. Please check your username and password.");
      }
    } catch {
      setError("Unable to sign in right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0B0A] text-[#F5EFE6] flex items-center justify-center px-5 py-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
        className="w-full max-w-md rounded-3xl border border-[#C9A86A]/25 bg-[#171412] p-7 sm:p-9 text-center shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
      >
        <MonogramCrest monogram={monogram} size="sm" />
        <p className="mt-4 text-[11px] uppercase tracking-[0.24em] text-[#C9A86A]">
          Protected Admin Portal
        </p>
        <h1 className="mt-2 font-ui text-2xl font-semibold text-[#F5EFE6]">
          Wedding Invitation Studio
        </h1>
        <p className="mt-1.5 text-xs text-[#F5EFE6]/65">
          Sign in with your administrator credentials to manage invitation
          details, story milestones, and events.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4 text-left font-ui">
          <div>
            <label
              htmlFor="admin-username"
              className="block text-[11px] uppercase tracking-[0.18em] text-[#C9A86A] mb-1.5"
            >
              Username or Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#C9A86A]" />
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin@wedding.pk"
                className="w-full min-h-[46px] rounded-xl border border-[#C9A86A]/25 bg-[#0D0B0A] pl-10 pr-4 py-2.5 text-sm text-[#F5EFE6] placeholder:text-[#F5EFE6]/30 focus:border-[#C9A86A] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-[11px] uppercase tracking-[0.18em] text-[#C9A86A] mb-1.5"
            >
              Password / Passkey
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#C9A86A]" />
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full min-h-[46px] rounded-xl border border-[#C9A86A]/25 bg-[#0D0B0A] pl-10 pr-4 py-2.5 text-sm text-[#F5EFE6] placeholder:text-[#F5EFE6]/30 focus:border-[#C9A86A] focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-xl border border-[#C9A86A]/45 bg-[#0D0B0A] px-3.5 py-2.5 text-xs text-[#C9A86A]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-[48px] rounded-full bg-[#C9A86A] text-[#0D0B0A] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#F5EFE6] transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ShieldCheck className="h-4 w-4" />
            )}
            <span>{loading ? "Signing In..." : "Sign In"}</span>
          </button>
        </form>

        <div className="mt-7 pt-5 border-t border-[#C9A86A]/15">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#F5EFE6]/70 hover:text-[#C9A86A] transition-colors"
          >
            <ArrowRight className="h-3.5 w-3.5" />
            <span>Back to Wedding Invitation</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
