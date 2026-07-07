import Link from "next/link";
import { AlertCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../../components/ui/utils";

/* ════════════════════════════════════════════════════════════════
   🔌 BACKEND INTEGRATION — point d'injection des données
   ─────────────────────────────────────────────────────────────
   Ce composant est un afficheur pur. Il ne sait rien de l'API.
   La transformation API → AgentStatCardData[] se fait dans
   AgentDashboard.tsx via transformApiStatsToCards().

   Pour connecter l'API :
     const { data, isLoading, error } = useAgentStatsQuery(agentId);
     const cards = data ? transformApiStatsToCards(data) : [];
     <AgentStats cards={cards} isLoading={isLoading} error={error?.message} />
   ════════════════════════════════════════════════════════════════ */

/* ─── Types publics (réutilisés par AgentDashboard) ─── */

export type BadgeVariant = "green-pill" | "green-text" | "gray-text";

export interface AgentStatCardData {
  icon: LucideIcon;
  badge: { label: string; variant: BadgeVariant };
  label: string;
  value: string;
  unit?: string;
  greenValue?: boolean;
  subtitle?: string;
  /** 0-100. Si présent, affiche une barre de progression. */
  progress?: number;
  /** Route Next.js. Si présent, la carte est un lien cliquable. */
  href?: string;
}

/** Type de la réponse brute attendue depuis l'API. */
export interface AgentStatsApiResponse {
  housesVisited: number;
  housesVisitedTrend: number;
  remainingStops: number;
  estimatedTimeMinutes: number;
  distanceKm: number;
  completionRate: number;
}

/* ─── Skeleton de chargement ─── */

function StatCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 animate-pulse">
      <div className="flex justify-between items-start mb-3">
        <div className="h-10 w-10 rounded-xl bg-gray-100" />
        <div className="h-5 w-12 rounded-full bg-gray-100" />
      </div>
      <div className="h-3 w-28 rounded bg-gray-100 mb-2" />
      <div className="h-9 w-16 rounded bg-gray-100 mb-3" />
      <div className="h-1.5 w-full rounded-full bg-gray-100" />
    </div>
  );
}

/* ─── Props ─── */

interface AgentStatsProps {
  cards: AgentStatCardData[];
  isLoading?: boolean;
  error?: string | null;
  className?: string;
}

/* ─── Composant ─── */

export function AgentStats({ cards, isLoading, error, className }: AgentStatsProps) {
  if (error) {
    return (
      <div
        role="alert"
        className={cn(
          "flex items-center gap-3 bg-red-50 border border-red-100 rounded-2xl px-5 py-4",
          className
        )}
      >
        <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" aria-hidden="true" />
        <p className="text-sm text-red-600">{error}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", className)}>
        {Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)}
      </div>
    );
  }

  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", className)}>
      {cards.map((card, i) => {
        const Icon = card.icon;

        const inner = (
          <>
            <div className="flex items-start justify-between gap-2">
              <div className="h-10 w-10 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
                <Icon className="h-5 w-5 text-green-700" aria-hidden="true" />
              </div>
              <span
                className={cn(
                  "text-xs font-medium leading-none",
                  card.badge.variant === "green-pill" &&
                    "bg-green-50 text-green-700 px-2.5 py-1.5 rounded-full",
                  card.badge.variant === "green-text" && "text-green-600 pt-1",
                  card.badge.variant === "gray-text"  && "text-gray-400 pt-1"
                )}
              >
                {card.badge.label}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-sm text-gray-500">{card.label}</p>
              <p
                className={cn(
                  "text-4xl font-bold leading-none tracking-tight",
                  card.greenValue ? "text-green-700" : "text-gray-900"
                )}
              >
                {card.value}
                {card.unit && (
                  <span className="text-base font-semibold text-gray-400 ml-1">{card.unit}</span>
                )}
              </p>
            </div>

            {card.progress !== undefined ? (
              <div className="h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-green-600 transition-all duration-500"
                  style={{ width: `${Math.min(Math.max(card.progress, 0), 100)}%` }}
                  role="progressbar"
                  aria-valuenow={card.progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                />
              </div>
            ) : card.subtitle ? (
              <p className="text-xs text-gray-400">{card.subtitle}</p>
            ) : null}
          </>
        );

        const cls = cn(
          "bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col gap-3",
          card.href &&
            "cursor-pointer hover:shadow-md hover:border-green-100 transition-all duration-200"
        );

        return card.href ? (
          <Link key={i} href={card.href} className={cls}>
            {inner}
          </Link>
        ) : (
          <div key={i} className={cls}>
            {inner}
          </div>
        );
      })}
    </div>
  );
}

export default AgentStats;