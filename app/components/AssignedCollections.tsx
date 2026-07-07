"use client";

import { Check, Clock, MapPin } from "lucide-react";
import { cn } from "../../components/ui/utils";

/* ════════════════════════════════════════════════════════════════
   🔌 BACKEND INTEGRATION
   ─────────────────────────────────────────────────────────────
   API endpoint : GET /api/v1/agent/{agentId}/route
   Remplacer les données simulées dans AgentDashboard.tsx par :

     const { data, isLoading } = useAgentRouteQuery(agentId);
     const stops = data?.stops.map(transformApiStop) ?? [];
     <AssignedCollections stops={stops} isLoading={isLoading} />

   Structure de réponse attendue → ParcourStopApiResponse ci-dessous.
   ════════════════════════════════════════════════════════════════ */

export interface ParcourStopApiResponse {
  id: string;
  address: string;
  /** Description courte : type de bac, heure prévue, distance… */
  description: string;
  /** "completed" | "in_progress" | "pending" */
  status: string;
  /** Libellé du badge affiché (ex: "Collecté", "En cours") */
  badgeLabel?: string;
  /** Heure prévue au format "HH:mm" (pour les arrêts pending) */
  scheduledTime?: string;
}

export type StopStatus = "completed" | "current" | "pending";

export interface ParcourStop {
  id: string;
  address: string;
  subtitle: string;
  status: StopStatus;
  badge?: string;
  time?: string;
}

/* ════════════════════════════════════════════════════════════════
   🔄 TRANSFORM : API → composant
   ════════════════════════════════════════════════════════════════ */

export function transformApiStop(raw: ParcourStopApiResponse): ParcourStop {
  const statusMap: Record<string, StopStatus> = {
    completed:   "completed",
    in_progress: "current",
    pending:     "pending",
  };
  return {
    id:       raw.id,
    address:  raw.address,
    subtitle: raw.description,
    status:   statusMap[raw.status] ?? "pending",
    badge:    raw.badgeLabel,
    time:     raw.scheduledTime,
  };
}

/* ─── Skeleton ─── */

function StopSkeleton() {
  return (
    <div className="flex items-start gap-3 px-5 py-3.5 animate-pulse">
      <div className="h-8 w-8 rounded-full bg-gray-100 flex-shrink-0 mt-0.5" />
      <div className="flex-1 pt-0.5">
        <div className="h-3.5 w-40 bg-gray-100 rounded mb-1.5" />
        <div className="h-3 w-24 bg-gray-100 rounded" />
      </div>
      <div className="h-6 w-16 bg-gray-100 rounded-md flex-shrink-0" />
    </div>
  );
}

/* ─── Dot icons ─── */

function StopDot({ status }: { status: StopStatus }) {
  if (status === "completed") {
    return (
      <div className="relative z-10 h-8 w-8 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
        <Check className="h-4 w-4 text-white" strokeWidth={2.5} aria-hidden="true" />
      </div>
    );
  }
  if (status === "current") {
    return (
      <div className="relative z-10 h-8 w-8 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0 ring-4 ring-green-100">
        <div className="h-2.5 w-2.5 rounded-full bg-white" aria-hidden="true" />
      </div>
    );
  }
  return (
    <div className="relative z-10 h-8 w-8 rounded-full border-2 border-gray-200 bg-white flex items-center justify-center flex-shrink-0">
      <Clock className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
    </div>
  );
}

/* ─── Props ─── */

interface AssignedCollectionsProps {
  title?: string;
  totalStops?: number;
  completedStops?: number;
  stops?: ParcourStop[];
  isLoading?: boolean;
  /** Appelé au clic sur un arrêt — prépare la navigation vers le détail */
  onStopClick?: (stop: ParcourStop) => void;
  onViewAll?: () => void;
  viewAllLabel?: string;
  className?: string;
}

/* ─── Component ─── */

export function AssignedCollections({
  title          = "Parcours du jour",
  totalStops     = 17,
  completedStops = 8,
  stops          = [],
  isLoading      = false,
  onStopClick,
  onViewAll,
  viewAllLabel,
  className,
}: AssignedCollectionsProps) {
  const progress     = totalStops > 0 ? Math.round((completedStops / totalStops) * 100) : 0;
  const footerLabel  = viewAllLabel ?? `Voir tout le planning (${totalStops} arrêts)`;

  return (
    <div className={cn("bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col", className)}>

      {/* Header */}
      <div className="px-5 pt-5 pb-3 flex-shrink-0">
        <h3 className="text-base font-bold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-400 mt-0.5">
          {totalStops} arrêts prévus&nbsp;•&nbsp;{progress}% réalisés
        </p>
      </div>

      {/* Timeline */}
      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => <StopSkeleton key={i} />)
        ) : stops.length === 0 ? (
          <div className="flex flex-col items-center gap-2 px-5 py-12 text-center">
            <MapPin className="h-8 w-8 text-gray-200" aria-hidden="true" />
            <p className="text-sm text-gray-400">Aucun arrêt pour le moment.</p>
          </div>
        ) : (
          stops.map((stop, index) => {
            const isLast     = index === stops.length - 1;
            const clickable  = !!onStopClick;

            const rowContent = (
              <div className="flex items-start gap-3 px-5 py-3.5">
                {/* Dot + connector */}
                <div className="flex flex-col items-center flex-shrink-0 self-stretch">
                  <StopDot status={stop.status} />
                  {!isLast && (
                    <div
                      className="w-px flex-1 bg-gray-200 mt-1"
                      style={{ minHeight: 16 }}
                      aria-hidden="true"
                    />
                  )}
                </div>

                {/* Content */}
                <div className="flex items-start justify-between flex-1 min-w-0 pt-0.5 pb-1">
                  <div className="min-w-0 pr-2">
                    <p
                      className={cn(
                        "text-sm font-semibold leading-snug",
                        stop.status === "completed"
                          ? "line-through text-gray-400"
                          : "text-gray-900"
                      )}
                    >
                      {stop.address}
                    </p>
                    <p
                      className={cn(
                        "text-xs mt-0.5",
                        stop.status === "current"
                          ? "text-green-600 font-medium"
                          : "text-gray-400"
                      )}
                    >
                      {stop.subtitle}
                    </p>
                  </div>

                  {/* Badge / time */}
                  <div className="flex-shrink-0">
                    {stop.badge ? (
                      <span
                        className={cn(
                          "inline-block text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-md",
                          stop.status === "completed"
                            ? "bg-green-700 text-white"
                            : "bg-green-100 text-green-700"
                        )}
                      >
                        {stop.badge}
                      </span>
                    ) : stop.time ? (
                      <span className="inline-block text-xs font-medium tabular-nums text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                        {stop.time}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            );

            return (
              <div
                key={stop.id}
                className={cn(
                  "relative",
                  stop.status === "current" && "bg-green-50",
                  clickable && "cursor-pointer hover:bg-gray-50 transition-colors"
                )}
                onClick={clickable ? () => onStopClick(stop) : undefined}
                role={clickable ? "button" : undefined}
                tabIndex={clickable ? 0 : undefined}
                onKeyDown={
                  clickable
                    ? e => { if (e.key === "Enter" || e.key === " ") onStopClick(stop); }
                    : undefined
                }
                aria-label={clickable ? `Voir le détail : ${stop.address}` : undefined}
              >
                {stop.status === "current" && (
                  <div className="absolute inset-y-0 left-0 w-1 bg-green-600" aria-hidden="true" />
                )}
                {rowContent}
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-gray-100 flex-shrink-0">
        <button
          type="button"
          onClick={onViewAll}
          className="text-sm font-semibold text-green-700 hover:text-green-900 transition-colors focus:outline-none focus-visible:underline"
        >
          {footerLabel}
        </button>
      </div>
    </div>
  );
}

export default AssignedCollections;