"use client";

import { useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import {
  Calendar, CheckCircle2, Clock, Leaf, Award, MapPin, Package,
  ChevronRight, Plus, ArrowUpRight, ArrowDownRight, Bell, Filter,
  ClipboardList, TrendingDown, X, AlertTriangle, Search,
  ChevronDown, Ban,
} from 'lucide-react';

/* ── Types ──────────────────────────────────────────────── */

type CollectionStatus = 'Confirmée' | 'En attente' | 'Complétée' | 'Annulée';

interface Collection {
  id: number;
  type: string;
  date: string;
  time?: string;
  address?: string;
  status: CollectionStatus;
  icon: string;
  kg?: number;
}

/* ── Initial data ───────────────────────────────────────── */

const monthlyWaste = [
  { mois: 'Août',  kg: 210 },
  { mois: 'Sept',  kg: 195 },
  { mois: 'Oct',   kg: 230 },
  { mois: 'Nov',   kg: 185 },
  { mois: 'Déc',   kg: 160 },
  { mois: 'Jan',   kg: 142 },
];

const INITIAL_COLLECTIONS: Collection[] = [
  { id: 1, type: 'Déchets recyclables', date: '2026-01-23', time: '09:00 – 11:00', address: 'Akwa, Douala',         status: 'Confirmée',  icon: '♻️', kg: undefined },
  { id: 2, type: 'Déchets verts',       date: '2026-01-25', time: '14:00 – 16:00', address: 'Bonapriso, Douala',    status: 'En attente', icon: '🍃', kg: undefined },
  { id: 3, type: 'Encombrants',         date: '2026-01-15', time: '10:00 – 12:00', address: 'Akwa, Douala',         status: 'Complétée',  icon: '📦', kg: 45 },
  { id: 4, type: 'Déchets recyclables', date: '2026-01-10', time: '08:00 – 10:00', address: 'Bonanjo, Douala',      status: 'Complétée',  icon: '♻️', kg: 12 },
  { id: 5, type: 'Déchets verts',       date: '2026-01-05', time: '14:00 – 16:00', address: 'Bonapriso, Douala',    status: 'Complétée',  icon: '🍃', kg: 28 },
  { id: 6, type: 'Encombrants',         date: '2025-12-20', time: '09:00 – 11:00', address: 'Akwa, Douala',         status: 'Annulée',    icon: '📦', kg: undefined },
  { id: 7, type: 'Déchets recyclables', date: '2025-12-12', time: '08:00 – 10:00', address: 'Deido, Douala',        status: 'Complétée',  icon: '♻️', kg: 33 },
  { id: 8, type: 'Déchets verts',       date: '2025-11-28', time: '14:00 – 16:00', address: 'Bonapriso, Douala',    status: 'Complétée',  icon: '🍃', kg: 19 },
];

const TYPE_ICONS: Record<string, string> = {
  'Déchets recyclables': '♻️',
  'Déchets verts':       '🍃',
  'Encombrants':         '📦',
};

/* ── Helpers ────────────────────────────────────────────── */

function fmtDate(d: string, opts?: Intl.DateTimeFormatOptions) {
  return new Date(d).toLocaleDateString('fr-FR', opts ?? { day: 'numeric', month: 'long', year: 'numeric' });
}

/* ── Sub-components ─────────────────────────────────────── */

function StatusBadge({ status }: { status: CollectionStatus }) {
  const map: Record<CollectionStatus, string> = {
    Confirmée:  'bg-emerald-100 text-emerald-700',
    'En attente': 'bg-amber-100 text-amber-700',
    Complétée:  'bg-blue-100 text-blue-700',
    Annulée:    'bg-red-100 text-red-500',
  };
  const dot: Record<CollectionStatus, string> = {
    Confirmée:   'bg-emerald-500',
    'En attente':'bg-amber-500',
    Complétée:   'bg-blue-500',
    Annulée:     'bg-red-400',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${map[status]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot[status]}`} />
      {status}
    </span>
  );
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 shadow-lg rounded-xl px-4 py-3 text-sm">
      <p className="text-gray-500 mb-1">{label}</p>
      <p className="font-bold text-green-700">{payload[0].value} kg</p>
    </div>
  );
}

/* ── Cancel confirmation modal ──────────────────────────── */

function CancelModal({
  collection,
  onConfirm,
  onClose,
}: {
  collection: Collection;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <>
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md pointer-events-auto overflow-hidden">
          {/* Top band */}
          <div className="bg-red-50 px-6 pt-6 pb-5 border-b border-red-100 flex items-start gap-4">
            <div className="w-11 h-11 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-red-500" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 text-lg">Annuler la collecte ?</h3>
              <p className="text-sm text-gray-500 mt-0.5">Cette action est irréversible.</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Details */}
          <div className="px-6 py-5">
            <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm mb-5">
              <div className="flex items-center gap-2 text-gray-700 font-medium">
                <span className="text-lg">{collection.icon}</span>
                {collection.type}
              </div>
              <div className="flex items-center gap-2 text-gray-500">
                <Calendar className="w-4 h-4" />
                {fmtDate(collection.date, { weekday: 'long', day: 'numeric', month: 'long' })}
                {collection.time && <> · {collection.time}</>}
              </div>
              {collection.address && (
                <div className="flex items-center gap-2 text-gray-500">
                  <MapPin className="w-4 h-4" />
                  {collection.address}
                </div>
              )}
            </div>
            <p className="text-sm text-gray-500 mb-6">
              La collecte sera marquée comme <strong>Annulée</strong> et apparaîtra dans votre historique.
            </p>
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 px-4 py-2.5 rounded-xl transition-colors"
              >
                Garder la collecte
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 text-sm font-semibold text-white bg-red-500 hover:bg-red-600 px-4 py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <Ban className="w-4 h-4" />
                Confirmer l'annulation
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ── History panel ──────────────────────────────────────── */

function HistoryPanel({ collections }: { collections: Collection[] }) {
  const [search, setSearch]   = useState('');
  const [filter, setFilter]   = useState<CollectionStatus | 'Toutes'>('Toutes');
  const [open,   setOpen]     = useState(false);

  const statusOptions: (CollectionStatus | 'Toutes')[] = ['Toutes', 'Complétée', 'Annulée'];

  const filtered = collections
    .filter(c => ['Complétée', 'Annulée'].includes(c.status))
    .filter(c => filter === 'Toutes' || c.status === filter)
    .filter(c => c.type.toLowerCase().includes(search.toLowerCase()) ||
                 (c.address ?? '').toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
        {/* Filter dropdown */}
        <div className="relative">
          <button
            onClick={() => setOpen(o => !o)}
            className="flex items-center gap-1.5 text-sm text-gray-600 border border-gray-200 px-3 py-2 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <Filter className="w-3.5 h-3.5" />
            {filter}
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
          {open && (
            <div className="absolute right-0 top-full mt-1 bg-white border border-gray-100 rounded-xl shadow-lg overflow-hidden z-10 min-w-[140px]">
              {statusOptions.map(opt => (
                <button
                  key={opt}
                  onClick={() => { setFilter(opt); setOpen(false); }}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors
                    ${filter === opt ? 'bg-green-50 text-green-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Rows */}
      {filtered.length === 0 ? (
        <div className="text-center py-10 text-gray-400 text-sm">Aucune collecte trouvée.</div>
      ) : (
        <div className="divide-y divide-gray-50">
          {filtered.map(c => (
            <div key={c.id} className="py-4 flex items-center gap-4">
              <span className="text-xl w-8 text-center flex-shrink-0">{c.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-0.5">
                  <span className="font-medium text-sm text-gray-800">{c.type}</span>
                  <StatusBadge status={c.status} />
                </div>
                <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {fmtDate(c.date)}
                  </span>
                  {c.address && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {c.address}
                    </span>
                  )}
                </div>
              </div>
              {c.kg !== undefined && (
                <span className="text-sm font-semibold text-gray-600 flex-shrink-0">{c.kg} kg</span>
              )}
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-gray-400 text-center pt-2">
        {filtered.length} collecte{filtered.length !== 1 ? 's' : ''} affichée{filtered.length !== 1 ? 's' : ''}
      </p>
    </div>
  );
}

/* ── Main Dashboard ─────────────────────────────────────── */

export function Dashboard() {
  const [collections, setCollections] = useState<Collection[]>(INITIAL_COLLECTIONS);
  const [activeTab, setActiveTab]     = useState<'upcoming' | 'history'>('upcoming');
  const [cancelTarget, setCancelTarget] = useState<Collection | null>(null);

  const upcoming = collections.filter(c => ['Confirmée', 'En attente'].includes(c.status));

  const handleCancel = () => {
    if (!cancelTarget) return;
    setCollections(prev =>
      prev.map(c => c.id === cancelTarget.id ? { ...c, status: 'Annulée' as CollectionStatus } : c)
    );
    setCancelTarget(null);
    // Switch to history so user sees the result
    setActiveTab('history');
  };

  const firstKg = monthlyWaste[0].kg;
  const lastKg  = monthlyWaste[monthlyWaste.length - 1].kg;
  const delta   = Math.round(((lastKg - firstKg) / firstKg) * 100);
  const trending = delta <= 0;

  const stats = [
    { label: 'Collectes totales',   value: collections.filter(c => c.status === 'Complétée').length.toString(), sub: '+3 ce mois',     icon: CheckCircle2, bg: 'bg-green-50',  fg: 'text-green-700',  up: true  },
    { label: 'Demandes effectuées', value: collections.filter(c => c.status !== 'Annulée').length.toString(),   sub: '+2 ce mois',     icon: ClipboardList,bg: 'bg-blue-50',   fg: 'text-blue-700',   up: true  },
    { label: 'En attente',          value: upcoming.length.toString(),                                           sub: 'Cette semaine',  icon: Clock,        bg: 'bg-amber-50',  fg: 'text-amber-700',  up: false },
    { label: 'Niveau éco-citoyen',  value: 'Gold',                                                              sub: '80 pts Platinum',icon: Award,        bg: 'bg-yellow-50', fg: 'text-yellow-700', up: null  },
  ];

  return (
    <section id="dashboard" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* ── Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full mb-3 tracking-wide uppercase">
              <Award className="w-3.5 h-3.5" /> Tableau de bord
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">Bonjour, Jean 👋</h2>
            <p className="text-gray-500 mt-1">Voici un résumé de votre activité SmartWaste.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors shadow-sm">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <button
              onClick={() => document.getElementById('demande')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-md shadow-green-700/20 transition-all hover:-translate-y-px"
            >
              <Plus className="w-4 h-4" /> Nouvelle collecte
            </button>
          </div>
        </div>

        {/* ── Stats ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map(({ label, value, sub, icon: Icon, bg, fg, up }) => (
            <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col gap-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className={`w-11 h-11 ${bg} ${fg} rounded-xl flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
                {up === true  && <ArrowUpRight className="w-4 h-4 text-emerald-500" />}
                {up === false && <Clock        className="w-4 h-4 text-amber-400"   />}
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{value}</div>
                <div className="text-sm text-gray-400 mt-0.5">{label}</div>
              </div>
              <div className="text-xs text-gray-500 border-t border-gray-50 pt-3">{sub}</div>
            </div>
          ))}
        </div>

        {/* ── Main grid ── */}
        <div className="grid lg:grid-cols-3 gap-6">

          {/* Left col */}
          <div className="lg:col-span-2 flex flex-col gap-6">

            {/* Chart */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="font-semibold text-gray-800 text-base">Quantité de déchets collectés</h3>
                  <p className="text-sm text-gray-400 mt-0.5">Évolution mensuelle (kg)</p>
                </div>
                <div className={`inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-xl
                  ${trending ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
                  {trending
                    ? <><ArrowDownRight className="w-4 h-4" /> {Math.abs(delta)}% en baisse</>
                    : <><ArrowUpRight   className="w-4 h-4" /> +{delta}% en hausse</>}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={monthlyWaste} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="mois" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} unit=" kg" />
                  <Tooltip content={<CustomTooltip />} />
                  <ReferenceLine
                    y={Math.round(monthlyWaste.reduce((a, b) => a + b.kg, 0) / monthlyWaste.length)}
                    stroke="#d1fae5" strokeDasharray="4 4"
                    label={{ value: 'Moy.', position: 'right', fontSize: 11, fill: '#6ee7b7' }}
                  />
                  <Line type="monotone" dataKey="kg" stroke="#15803d" strokeWidth={2.5}
                    dot={{ r: 4, fill: '#15803d', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 6, fill: '#15803d', stroke: '#fff', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-50 text-xs text-gray-400">
                <TrendingDown className="w-4 h-4 text-emerald-500" />
                La quantité de déchets est en baisse sur les 6 derniers mois — continuez ainsi !
              </div>
            </div>

            {/* Collections tabs */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-6 pt-5 pb-0 border-b border-gray-100">
                <div className="flex gap-1">
                  {(['upcoming', 'history'] as const).map((tab) => (
                    <button key={tab} onClick={() => setActiveTab(tab)}
                      className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all
                        ${activeTab === tab ? 'text-green-700 border-green-700' : 'text-gray-400 border-transparent hover:text-gray-600'}`}
                    >
                      {tab === 'upcoming'
                        ? <><Calendar className="w-4 h-4" /> À venir {upcoming.length > 0 && <span className="bg-green-100 text-green-700 text-xs px-1.5 py-0.5 rounded-full">{upcoming.length}</span>}</>
                        : <><CheckCircle2 className="w-4 h-4" /> Historique</>}
                    </button>
                  ))}
                </div>
              </div>

              <div className="px-6 py-2">
                {activeTab === 'upcoming' ? (
                  upcoming.length === 0 ? (
                    <div className="text-center py-12 text-gray-400 text-sm">
                      <Package className="w-10 h-10 mx-auto mb-3 text-gray-200" />
                      Aucune collecte à venir.
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-50">
                      {upcoming.map((c) => (
                        <div key={c.id} className="py-5 flex flex-col sm:flex-row sm:items-center gap-4">
                          <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0 text-lg">
                            {c.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span className="font-semibold text-gray-900 text-sm">{c.type}</span>
                              <StatusBadge status={c.status} />
                            </div>
                            <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5" />
                                {fmtDate(c.date, { weekday: 'long', day: 'numeric', month: 'long' })}
                              </span>
                              {c.time && <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{c.time}</span>}
                              {c.address && <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{c.address}</span>}
                            </div>
                          </div>
                          <div className="flex gap-2 flex-shrink-0">
                            <button className="text-xs font-medium text-gray-500 hover:text-green-700 border border-gray-200 hover:border-green-300 px-3 py-1.5 rounded-lg transition-colors">
                              Modifier
                            </button>
                            <button
                              onClick={() => setCancelTarget(c)}
                              className="text-xs font-medium text-gray-400 hover:text-red-500 border border-gray-200 hover:border-red-200 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                            >
                              <Ban className="w-3.5 h-3.5" /> Annuler
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )
                ) : (
                  <div className="py-4">
                    <HistoryPanel collections={collections} />
                  </div>
                )}
              </div>

              {activeTab === 'upcoming' && upcoming.length > 0 && (
                <div className="px-6 py-4 border-t border-gray-50">
                  <button
                    onClick={() => setActiveTab('history')}
                    className="w-full text-sm text-green-700 font-medium hover:text-green-900 flex items-center justify-center gap-1 transition-colors"
                  >
                    Voir tout l'historique <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right sidebar */}
          <div className="flex flex-col gap-6">

            {/* Eco card */}
            <div className="bg-gradient-to-br from-green-800 to-green-900 rounded-2xl p-6 text-white relative overflow-hidden">
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-white/5 rounded-full" />
              <div className="absolute -bottom-8 -left-4 w-24 h-24 bg-white/5 rounded-full" />
              <div className="relative">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <div className="text-xs text-green-300 font-semibold uppercase tracking-widest mb-1">Impact</div>
                    <div className="text-lg font-bold">Éco-citoyen</div>
                  </div>
                  <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center">
                    <Leaf className="w-5 h-5 text-green-200" />
                  </div>
                </div>
                {[{ label: 'CO₂ économisé', value: 75 }, { label: 'Objectif mensuel', value: 70 }].map(({ label, value }) => (
                  <div key={label} className="mb-4">
                    <div className="flex justify-between text-xs text-green-300 mb-1.5">
                      <span>{label}</span>
                      <span className="text-white font-semibold">{value}%</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-green-300 rounded-full" style={{ width: `${value}%` }} />
                    </div>
                  </div>
                ))}
                <div className="mt-4 pt-4 border-t border-white/10 text-sm text-green-200 text-center">
                  🌍 Équivalent de <span className="text-white font-bold">12 arbres</span> sauvés ce mois-ci
                </div>
              </div>
            </div>

            {/* Quick actions */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="text-sm font-semibold text-gray-700 mb-4">Actions rapides</div>
              <div className="space-y-2">
                {[
                  { icon: Calendar,      label: 'Planifier une collecte',  href: 'demande'   },
                  { icon: ClipboardList, label: 'Mes demandes',            href: 'dashboard' },
                  { icon: Award,         label: 'Mes récompenses',         href: 'dashboard' },
                  { icon: Leaf,          label: 'Rapport environnemental', href: 'dashboard' },
                ].map(({ icon: Icon, label, href }) => (
                  <button key={label}
                    onClick={() => document.getElementById(href)?.scrollIntoView({ behavior: 'smooth' })}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors group text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-50 group-hover:bg-green-100 rounded-lg flex items-center justify-center transition-colors">
                        <Icon className="w-4 h-4 text-green-700" />
                      </div>
                      <span className="text-sm text-gray-700 group-hover:text-gray-900 font-medium">{label}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-green-600 transition-colors" />
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Cancel modal */}
      {cancelTarget && (
        <CancelModal
          collection={cancelTarget}
          onConfirm={handleCancel}
          onClose={() => setCancelTarget(null)}
        />
      )}
    </section>
  );
}