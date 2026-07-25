"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Mail, Check } from "lucide-react";
import { useToast } from "@/components/shared/Toast";

export function EmailSignup() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { toast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    toast("You're on the list! We'll send weekly updates.", "success");
  };

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-3">
        <Mail className="h-4 w-4 text-saffron" />
        <h3 className="type-label text-saffron">Weekly Digest</h3>
      </div>
      {subscribed ? (
        <div className="flex items-center gap-2 rounded-xl bg-emerald/10 p-4">
          <Check className="h-5 w-5 text-emerald" />
          <span className="text-sm text-emerald">You&apos;re subscribed! Check your inbox.</span>
        </div>
      ) : (
        <form onSubmit={handleSubscribe}>
          <p className="text-sm text-paper-muted mb-3">Get a weekly summary of India&apos;s biggest rank changes.</p>
          <div className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="input-premium !py-2.5 !pl-4 !text-sm flex-1"
              required
            />
            <button type="submit" className="btn-primary !py-2.5 !text-sm shrink-0">
              Subscribe
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
