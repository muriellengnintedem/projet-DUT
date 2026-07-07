"use client";

import { useState, useRef, useEffect } from "react";
import {
  Bell, ChevronDown, LogOut, Check,
  User, Settings
} from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "./ui/utils";

/* ─── Types ─── */

interface Notification {
  id: number;
  text: string;
  time: string;
  read: boolean;
  emoji: string;
}

interface DashboardTopbarProps {
  agentName?: string;
  agentRole?: string;
  pageTitle?: string;
  notifications?: Notification[];
  onLogout?: () => void;
}

/* ─── Notifications par défaut ─── */

const DEFAULT_NOTIFICATIONS: Notification[] = [
  { id: 1, text: "Nouvelle collecte assignée — Zone Nord",  time: "Il y a 5 min",  read: false, emoji: "🗑️" },
  { id: 2, text: "Rapport de collecte soumis avec succès",  time: "Il y a 30 min", read: false, emoji: "✅" },
  { id: 3, text: "Zone Urbaine Nord mise à jour",           time: "Il y a 2h",     read: true,  emoji: "🗺️" },
  { id: 4, text: "Nouveau message de l'équipe terrain",     time: "Hier",          read: true,  emoji: "💬" },
];

/* ─── Hook : fermer au clic extérieur ─── */

function useOutsideClick(
  ref: React.RefObject<HTMLElement | null>,
  cb: () => void
) {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) cb();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [ref, cb]);
}

/* ─── Composant ─── */

export function DashboardTopbar({
  agentName     = "Marc",
  agentRole     = "Agent terrain",
  pageTitle     = "Tableau de bord",
  notifications = DEFAULT_NOTIFICATIONS,
  onLogout,
}: DashboardTopbarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen,  setUserOpen]  = useState(false);
  const [notifs,    setNotifs]    = useState(notifications);

  const notifRef = useRef<HTMLDivElement>(null);
  const userRef  = useRef<HTMLDivElement>(null);

  useOutsideClick(notifRef, () => setNotifOpen(false));
  useOutsideClick(userRef,  () => setUserOpen(false));

  const unread  = notifs.filter(n => !n.read).length;
  const initial = agentName.charAt(0).toUpperCase();

  const markAllRead = () => setNotifs(ns => ns.map(n => ({ ...n, read: true })));
  const markRead    = (id: number) =>
    setNotifs(ns => ns.map(n => n.id === id ? { ...n, read: true } : n));

  const handleLogout = () => {
    onLogout?.();
    // 🔌 Remplacer par : router.push("/") ou signOut()
    console.log("[Topbar] Déconnexion");
  };

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center px-4 sm:px-6 gap-4 flex-shrink-0 z-30 shadow-sm">

      {/* ── Brand ── */}
      <div className="flex items-center gap-2.5 min-w-0">
        <Logo className="w-8 h-8 flex-shrink-0" />
        <span className="font-bold text-green-900 text-sm whitespace-nowrap hidden sm:block">
          SmartWaste
        </span>
        <span className="text-gray-200 hidden sm:block" aria-hidden="true">|</span>
        <h1 className="text-sm font-semibold text-gray-600 truncate">{pageTitle}</h1>
      </div>

      {/* Spacer */}
      <div className="flex-1" aria-hidden="true" />

      {/* ── Notifications ── */}
      <div ref={notifRef} className="relative">
        <button
          onClick={() => { setNotifOpen(o => !o); setUserOpen(false); }}
          aria-label={`${unread} notification${unread !== 1 ? "s" : ""} non lue${unread !== 1 ? "s" : ""}`}
          aria-expanded={notifOpen}
          aria-haspopup="true"
          className="relative p-2 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
        >
          <Bell className="w-5 h-5" />
          {unread > 0 && (
            <span
              aria-hidden="true"
              className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"
            />
          )}
        </button>

        {notifOpen && (
          <div
            role="dialog"
            aria-label="Notifications"
            className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-gray-900">Notifications</span>
                {unread > 0 && (
                  <span className="text-xs bg-red-100 text-red-600 font-bold px-1.5 py-0.5 rounded-full">
                    {unread}
                  </span>
                )}
              </div>
              {unread > 0 && (
                <button
                  onClick={markAllRead}
                  className="text-xs text-green-700 hover:text-green-900 font-semibold flex items-center gap-1 transition-colors"
                >
                  <Check className="w-3 h-3" />
                  Tout marquer lu
                </button>
              )}
            </div>

            <ul className="divide-y divide-gray-50 max-h-72 overflow-y-auto" role="list">
              {notifs.map(notif => (
                <li key={notif.id}>
                  <button
                    onClick={() => markRead(notif.id)}
                    className={cn(
                      "w-full flex items-start gap-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors",
                      !notif.read && "bg-green-50/60"
                    )}
                  >
                    <span className="text-base flex-shrink-0 mt-0.5" aria-hidden="true">
                      {notif.emoji}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className={cn("text-sm text-gray-700 leading-snug", !notif.read && "font-semibold")}>
                        {notif.text}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">{notif.time}</p>
                    </div>
                    {!notif.read && (
                      <span aria-hidden="true" className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0 mt-1.5" />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            <div className="px-4 py-3 border-t border-gray-100">
              <button className="text-sm text-green-700 hover:text-green-900 font-semibold w-full text-center transition-colors">
                Voir toutes les notifications
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── Menu utilisateur ── */}
      <div ref={userRef} className="relative">
        <button
          onClick={() => { setUserOpen(o => !o); setNotifOpen(false); }}
          aria-expanded={userOpen}
          aria-haspopup="menu"
          aria-label="Menu utilisateur"
          className="flex items-center gap-2 pl-1.5 pr-2 py-1.5 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
        >
          <div
            aria-hidden="true"
            className="w-7 h-7 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0"
          >
            <span className="text-white text-xs font-bold">{initial}</span>
          </div>
          <span className="hidden sm:block text-sm font-medium">{agentName}</span>
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "hidden sm:block w-3.5 h-3.5 text-gray-400 transition-transform duration-200",
              userOpen && "rotate-180"
            )}
          />
        </button>

        {userOpen && (
          <div
            role="menu"
            aria-label="Options utilisateur"
            className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden"
          >
            {/* Info */}
            <div className="px-4 py-3 border-b border-gray-100">
              <p className="text-sm font-bold text-gray-900">{agentName}</p>
              <p className="text-xs text-gray-400">{agentRole}</p>
            </div>

            {/* Actions */}
            {[
              { icon: User,     label: "Mon profil" },
              { icon: Settings, label: "Paramètres" },
            ].map(item => (
              <button
                key={item.label}
                role="menuitem"
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors text-left"
              >
                <item.icon className="w-4 h-4 text-gray-400 flex-shrink-0" aria-hidden="true" />
                {item.label}
              </button>
            ))}

            {/* Déconnexion */}
            <div className="border-t border-gray-100">
              <button
                role="menuitem"
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 hover:text-red-700 transition-colors text-left focus:outline-none"
              >
                <LogOut className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                Déconnexion
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── Bouton déconnexion direct (visible en dehors du menu) ── */}
      <button
        onClick={handleLogout}
        aria-label="Se déconnecter"
        title="Déconnexion"
        className={cn(
          "hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl",
          "text-sm font-medium text-gray-500",
          "hover:text-red-600 hover:bg-red-50 transition-colors",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
        )}
      >
        <LogOut className="w-4 h-4" aria-hidden="true" />
        <span className="hidden lg:block">Déconnexion</span>
      </button>

    </header>
  );
}