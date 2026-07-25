"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Bell, TrendingUp, TrendingDown, X } from "lucide-react";

interface Notification {
  id: string;
  message: string;
  type: "up" | "down";
  time: string;
}

const mockNotifications: Notification[] = [
  { id: "1", message: "HDI rank improved from #135 to #134", type: "up", time: "2h ago" },
  { id: "2", message: "GDP per Capita rank dropped from #139 to #141", type: "down", time: "1d ago" },
  { id: "3", message: "Internet Penetration improved to #68", type: "up", time: "3d ago" },
];

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [notifications] = useState<Notification[]>(mockNotifications);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative flex h-9 w-9 items-center justify-center rounded-xl text-paper-muted transition-all hover:bg-horizon/30 hover:text-paper"
        aria-label="Notifications"
      >
        <Bell className="h-4 w-4" />
        {notifications.length > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-saffron px-1 text-[10px] font-bold text-ink">
            {notifications.length}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="absolute right-0 top-full z-50 mt-2 w-80 rounded-xl border border-horizon/40 bg-panel p-4 shadow-2xl shadow-ink/60"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="type-label text-saffron">Rank Alerts</span>
                <button onClick={() => setOpen(false)} className="text-paper-muted hover:text-paper">
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="space-y-2">
                {notifications.map((n) => (
                  <div key={n.id} className="flex items-start gap-2 rounded-lg p-2 hover:bg-horizon/20">
                    <div className={cn("mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full", n.type === "up" ? "bg-emerald/15 text-emerald" : "bg-signal-red/15 text-signal-red")}>
                      {n.type === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    </div>
                    <div>
                      <p className="text-xs text-paper">{n.message}</p>
                      <p className="mt-0.5 text-[10px] text-paper-muted/40">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
