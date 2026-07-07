"use client";

import { Home, ClipboardList, Route, CheckCircle2 } from "lucide-react";
import {
  AgentStats,
  type AgentStatCardData,
  type AgentStatsApiResponse,
} from "./AgentStats";
import {
  AssignedCollections,
  transformApiStop,
  type ParcourStop,
  type ParcourStopApiResponse,
} from "./AssignedCollections";
import { MapCard } from "./MapCard";
import { cn } from "../../components/ui/utils";

/* ════════════════════════════════════════════════════════════════
   🔌 BACKEND INTEGRATION — données simulées
   ─────────────────────────────────────────────────────────────
   Remplacer MOCK_STATS et MOCK_STOPS par des appels réels :

     const { data: statsData, isLoading: statsLoading, error }
       = useAgentStatsQuery(agentId);   // GET /api/v1/agent/{id}/stats

     const { data: routeData, isLoading: routeLoading }
       = useAgentRouteQuery(agentId);   // GET /api/v1/agent/{id}/route

   Puis passer ces valeurs aux props ci-dessous.
   ════════════════════════════════════════════════════════════════ */

const MOCK_STATS: AgentStatsApiResponse = {
  housesVisited:        12,
  housesVisitedTrend:   12,
  remainingStops:        5,
  estimatedTimeMinutes: 45,
  distanceKm:          8.4,
  completionRate:       98,
};

const MOCK_STOPS: ParcourStopApiResponse[] = [
  { id: "s1", address: "12 Avenue des Champs",  description: "Bac Vert • 08:30",           status: "completed",   badgeLabel: "Collecté" },
  { id: "s2", address: "42 Rue de l'Écologie",  description: "3 Bacs • Proche de vous",    status: "in_progress", badgeLabel: "En cours" },
  { id: "s3", address: "15 Boulevard Vert",     description: "Point de collecte mutualisé", status: "pending",     scheduledTime: "10:15" },
  { id: "s4", address: "7 Place du Marché",     description: "Bac Jaune • Centre",          status: "pending",     scheduledTime: "10:45" },
];

/* ════════════════════════════════════════════════════════════════
   🔄 TRANSFORM — API → composant AgentStats
   Appeler cette fonction dès que la réponse de l'API est disponible.
   ════════════════════════════════════════════════════════════════ */

function transformApiStatsToCards(data: AgentStatsApiResponse): AgentStatCardData[] {
  const total = data.housesVisited + data.remainingStops;
  const visitedPct = total > 0 ? Math.round((data.housesVisited / total) * 100) : 0;

  return [
    {
      icon: Home,
      badge: { label: `+${data.housesVisitedTrend}%`, variant: "green-pill" },
      label: "Maisons visitées",
      value: String(data.housesVisited),
      progress: visitedPct,
      href: "/dashboard/collectes?status=visited", // 🔌 activer quand la page existe
    },
    {
      icon: ClipboardList,
      badge: { label: "En attente", variant: "gray-text" },
      label: "Restantes",
      value: String(data.remainingStops),
      subtitle: `Estimation : ${data.estimatedTimeMinutes} min`,
      href: "/dashboard/collectes?status=pending",
    },
    {
      icon: Route,
      badge: { label: "Distance", variant: "gray-text" },
      label: "KM parcourus",
      value: String(data.distanceKm),
      unit: "km",
      subtitle: "Optimisé par l'IA",
      href: "/dashboard/carte",
    },
    {
      icon: CheckCircle2,
      badge: { label: "Performance", variant: "green-text" },
      label: "Taux de complétion",
      value: `${data.completionRate}%`,
      greenValue: true,
      progress: data.completionRate,
      href: "/dashboard/rapports",
    },
  ];
}

/* ─── Props ─── */

interface AgentDashboardProps {
  agentName?: string;
  zoneName?: string;
  /* Overrides pour dev / tests */
  statsData?:    AgentStatsApiResponse;
  stopsData?:    ParcourStopApiResponse[];
  statsLoading?: boolean;
  routeLoading?: boolean;
  statsError?:   string | null;
  currentAddress?: string;
  wasteTypes?: string[];
  className?: string;
}

/* ─── Composant ─── */

export function AgentDashboard({
  agentName      = "Marc",
  zoneName       = "Zone Urbaine Nord",
  statsData      = MOCK_STATS,
  stopsData      = MOCK_STOPS,
  statsLoading   = false,
  routeLoading   = false,
  statsError     = null,
  currentAddress = "42 Rue de l'Écologie",
  wasteTypes     = ["Organique", "Recyclable", "Verre", "Papier", "Autre"],
  className,
}: AgentDashboardProps) {

  /* Transformations */
  const statCards: AgentStatCardData[] =
    statsLoading || statsError ? [] : transformApiStatsToCards(statsData);

  const stops: ParcourStop[] = stopsData.map(transformApiStop);
  const totalStops     = stopsData.length;
  const completedCount = stopsData.filter(s => s.status === "completed").length;

  /* ─── Handlers ─────────────────────────────────────────────
     Remplacer les console.log par router.push() une fois que
     les pages de destination existent.
     ──────────────────────────────────────────────────────── */

  const handleStopClick = (stop: ParcourStop) => {
    // 🔌 router.push(`/dashboard/collectes/${stop.id}`)
    console.log("[AgentDashboard] Clic arrêt :", stop.id);
  };

  const handleViewAll = () => {
    // 🔌 router.push("/dashboard/collectes")
    console.log("[AgentDashboard] Voir tout le planning");
  };

  const handleMapExpand = () => {
    // 🔌 router.push("/dashboard/carte")
    console.log("[AgentDashboard] Agrandir la carte");
  };

  const handleReportSubmit = (data: {
    weight: string;
    wasteType: string;
    observations: string;
  }) => {
    // 🔌 await api.post(`/api/v1/agent/report`, { ...data, address: currentAddress })
    console.log("[AgentDashboard] Rapport soumis :", data);
  };

  return (
    <div className={cn("space-y-5 sm:space-y-6", className)}>

      {/* Greeting */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
          Bonjour, {agentName} 👋
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Votre tournée du jour dans la{" "}
          <span className="text-green-700 font-semibold">{zoneName}</span>{" "}
          est en cours. Continuez comme ça&nbsp;!
        </p>
      </div>

      {/* KPI cards */}
      <AgentStats
        cards={statCards}
        isLoading={statsLoading}
        error={statsError}
      />

      {/* Map (2/3) + Parcours (1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 lg:items-stretch">

        <div className="lg:col-span-2">
          <MapCard
            currentAddress={currentAddress}
            wasteTypes={wasteTypes}
            onSubmitReport={handleReportSubmit}
            onExpand={handleMapExpand}
            className="h-full"
          />
        </div>

        <div className="lg:col-span-1">
          <AssignedCollections
            stops={stops}
            totalStops={totalStops}
            completedStops={completedCount}
            isLoading={routeLoading}
            onStopClick={handleStopClick}
            onViewAll={handleViewAll}
            className="h-full"
          />
        </div>

      </div>
    </div>
  );
}

export default AgentDashboard;