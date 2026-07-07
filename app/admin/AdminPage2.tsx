"use client";

import { useState, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Users, Package, QrCode, LogOut, Bell, Search, Filter,
  ChevronDown, MoreHorizontal, CheckCircle2, Ban, Eye,
  Download, X, Printer, Shield, MapPin, Phone, Mail,
  Calendar, Star, Truck, CreditCard, BarChart2,
  Map, UserCheck, Clock, TrendingUp, ArrowUpRight,
} from 'lucide-react';


type StatutDemande  = 'En attente' | 'Confirmée' | 'Complétée' | 'Annulée';
type StatutPaiement = 'Payé' | 'En attente' | 'Échoué';
type NomForfait     = 'Essentiel' | 'Standard' | 'Premium';

interface Forfait {
  id_forfait: number;
  nom: NomForfait;
  prix: number;         
  description: string;
}

interface Client {
  id_client: string;
  nom: string;
  prenom: string;
  numero: string;
  ville: string;
  email: string;
  nombre_collecte: number;
  id_forfait: number;
  qr_code?: string;
}

interface DemandeCollecte {
  id_demande: string;
  id_client: string;
  client_nom: string;   
  date_demande: string;
  localisation: string;
  quantite: string;
  statut: StatutDemande;
  date_rendez_vous: string;
  image?: string;
  id_agent?: string;
}

interface Paiement {
  id_paiement: string;
  id_client: string;
  client_nom: string;
  id_forfait: number;
  date_paiement: string;
  montant: number;
  statut: StatutPaiement;
}

interface Zone {
  id_zone: string;
  nom: string;
  dimension: string;
  ville: string;
}

interface Agent {
  id_agent: string;
  nom: string;
  prenom: string;
  date_naissance: string;
  numero_tel: string;
  email: string;
  nombre_collecte_effectue: number;
  nombre_demande: number;
  date_versement: string;
  zones: string[];      // ids des zones
}

interface Statistique {
  id_stat: string;
  zone_id: string;
  zone_nom: string;
  nb_clients_par_zone: number;
  nb_agents_par_zone: number;
  revenu_zone_par_mois: number;
  nb_ramassages_par_zone: number;
}

/* ══════════════════════════════════════════════════════════
   DONNÉES MOCK
══════════════════════════════════════════════════════════ */

const FORFAITS: Forfait[] = [
  { id_forfait:1, nom:'Essentiel', prix:3000,  description:'1 passage/sem, 2 sacs, 10 sacs gratuits/mois' },
  { id_forfait:2, nom:'Standard',  prix:5000,  description:'2 passages/sem, 4 sacs, 20 sacs gratuits/mois' },
  { id_forfait:3, nom:'Premium',   prix:10000, description:'3 passages/sem, 8 sacs, collecte express 24h' },
];

const CLIENTS: Client[] = [
  { id_client:'CLT-001', nom:'Mbarga',  prenom:'Jean',    numero:'+237 6 70 12 34 56', ville:'Douala',  email:'j.mbarga@gmail.com',   nombre_collecte:24, id_forfait:3 },
  { id_client:'CLT-002', nom:'Nkolo',   prenom:'Aïcha',   numero:'+237 6 55 98 76 54', ville:'Douala',  email:'a.nkolo@yahoo.fr',     nombre_collecte:12, id_forfait:2 },
  { id_client:'CLT-003', nom:'Ekwé',    prenom:'Paul',    numero:'+237 6 82 44 21 09', ville:'Yaoundé', email:'p.ekwe@outlook.com',   nombre_collecte:2,  id_forfait:1 },
  { id_client:'CLT-004', nom:'Fotso',   prenom:'Marie',   numero:'+237 6 93 67 33 11', ville:'Douala',  email:'m.fotso@gmail.com',    nombre_collecte:9,  id_forfait:2 },
  { id_client:'CLT-005', nom:'Ngassa',  prenom:'Claude',  numero:'+237 6 41 55 88 72', ville:'Bafoussam',email:'c.ngassa@hotmail.com',nombre_collecte:6,  id_forfait:1 },
  { id_client:'CLT-006', nom:'Kamga',   prenom:'Estelle', numero:'+237 6 78 23 90 45', ville:'Douala',  email:'e.kamga@gmail.com',    nombre_collecte:17, id_forfait:3 },
];

const ZONES: Zone[] = [
  { id_zone:'ZN-01', nom:'Akwa',       dimension:'12 km²', ville:'Douala'    },
  { id_zone:'ZN-02', nom:'Bonapriso',  dimension:'8 km²',  ville:'Douala'    },
  { id_zone:'ZN-03', nom:'Bonanjo',    dimension:'5 km²',  ville:'Douala'    },
  { id_zone:'ZN-04', nom:'Biyem-Assi', dimension:'15 km²', ville:'Yaoundé'   },
  { id_zone:'ZN-05', nom:'Bafoussam Centre', dimension:'10 km²', ville:'Bafoussam' },
];

const AGENTS: Agent[] = [
  { id_agent:'AGT-001', nom:'Tchinda',  prenom:'Roger',   date_naissance:'1990-04-12', numero_tel:'+237 6 11 22 33 44', email:'r.tchinda@smartwaste.cm',  nombre_collecte_effectue:120, nombre_demande:45, date_versement:'2026-01-31', zones:['ZN-01','ZN-02'] },
  { id_agent:'AGT-002', nom:'Bello',    prenom:'Fatima',  date_naissance:'1995-08-22', numero_tel:'+237 6 55 66 77 88', email:'f.bello@smartwaste.cm',    nombre_collecte_effectue:87,  nombre_demande:32, date_versement:'2026-01-31', zones:['ZN-03'] },
  { id_agent:'AGT-003', nom:'Manga',    prenom:'Pierre',  date_naissance:'1988-01-30', numero_tel:'+237 6 99 00 11 22', email:'p.manga@smartwaste.cm',    nombre_collecte_effectue:210, nombre_demande:68, date_versement:'2026-01-31', zones:['ZN-04'] },
  { id_agent:'AGT-004', nom:'Njoya',    prenom:'Amina',   date_naissance:'1993-11-05', numero_tel:'+237 6 33 44 55 66', email:'a.njoya@smartwaste.cm',    nombre_collecte_effectue:54,  nombre_demande:20, date_versement:'2026-01-31', zones:['ZN-05'] },
];

const DEMANDES: DemandeCollecte[] = [
  { id_demande:'DEM-001', id_client:'CLT-001', client_nom:'Jean Mbarga',    date_demande:'2026-01-20', localisation:'Akwa, Rue de la Paix',     quantite:'4 sacs',   statut:'Confirmée',  date_rendez_vous:'2026-01-23', id_agent:'AGT-001' },
  { id_demande:'DEM-002', id_client:'CLT-002', client_nom:'Aïcha Nkolo',    date_demande:'2026-01-22', localisation:'Bonapriso, Avenue du Lac',  quantite:'2 sacs',   statut:'En attente', date_rendez_vous:'2026-01-25' },
  { id_demande:'DEM-003', id_client:'CLT-004', client_nom:'Marie Fotso',    date_demande:'2026-01-19', localisation:'Deido, Carrefour Central',  quantite:'1 meuble', statut:'Complétée',  date_rendez_vous:'2026-01-22', id_agent:'AGT-002' },
  { id_demande:'DEM-004', id_client:'CLT-006', client_nom:'Estelle Kamga',  date_demande:'2026-01-17', localisation:'Akwa, Rue Joffre',          quantite:'8 sacs',   statut:'Complétée',  date_rendez_vous:'2026-01-20', id_agent:'AGT-001' },
  { id_demande:'DEM-005', id_client:'CLT-003', client_nom:'Paul Ekwé',      date_demande:'2026-01-24', localisation:'Biyem-Assi, Yaoundé',       quantite:'2 sacs',   statut:'En attente', date_rendez_vous:'2026-01-28' },
  { id_demande:'DEM-006', id_client:'CLT-005', client_nom:'Claude Ngassa',  date_demande:'2026-01-13', localisation:'Bafoussam Centre',          quantite:'3 sacs',   statut:'Annulée',    date_rendez_vous:'2026-01-15' },
];

const PAIEMENTS: Paiement[] = [
  { id_paiement:'PAY-001', id_client:'CLT-001', client_nom:'Jean Mbarga',   id_forfait:3, date_paiement:'2026-01-01', montant:10000, statut:'Payé'       },
  { id_paiement:'PAY-002', id_client:'CLT-002', client_nom:'Aïcha Nkolo',   id_forfait:2, date_paiement:'2026-01-03', montant:5000,  statut:'Payé'       },
  { id_paiement:'PAY-003', id_client:'CLT-003', client_nom:'Paul Ekwé',     id_forfait:1, date_paiement:'2026-01-05', montant:3000,  statut:'En attente' },
  { id_paiement:'PAY-004', id_client:'CLT-004', client_nom:'Marie Fotso',   id_forfait:2, date_paiement:'2026-01-04', montant:5000,  statut:'Payé'       },
  { id_paiement:'PAY-005', id_client:'CLT-005', client_nom:'Claude Ngassa', id_forfait:1, date_paiement:'2026-01-06', montant:3000,  statut:'Échoué'     },
  { id_paiement:'PAY-006', id_client:'CLT-006', client_nom:'Estelle Kamga', id_forfait:3, date_paiement:'2026-01-02', montant:10000, statut:'Payé'       },
];

const STATS: Statistique[] = [
  { id_stat:'S-01', zone_id:'ZN-01', zone_nom:'Akwa',           nb_clients_par_zone:18, nb_agents_par_zone:2, revenu_zone_par_mois:120000, nb_ramassages_par_zone:54 },
  { id_stat:'S-02', zone_id:'ZN-02', zone_nom:'Bonapriso',       nb_clients_par_zone:12, nb_agents_par_zone:1, revenu_zone_par_mois:72000,  nb_ramassages_par_zone:30 },
  { id_stat:'S-03', zone_id:'ZN-03', zone_nom:'Bonanjo',         nb_clients_par_zone:8,  nb_agents_par_zone:1, revenu_zone_par_mois:48000,  nb_ramassages_par_zone:22 },
  { id_stat:'S-04', zone_id:'ZN-04', zone_nom:'Biyem-Assi',      nb_clients_par_zone:21, nb_agents_par_zone:2, revenu_zone_par_mois:95000,  nb_ramassages_par_zone:61 },
  { id_stat:'S-05', zone_id:'ZN-05', zone_nom:'Bafoussam Centre',nb_clients_par_zone:9,  nb_agents_par_zone:1, revenu_zone_par_mois:38000,  nb_ramassages_par_zone:18 },
];

/* ══════════════════════════════════════════════════════════
   STYLE MAPS
══════════════════════════════════════════════════════════ */

const PLAN_STYLE: Record<NomForfait, string> = {
  Essentiel: 'bg-blue-50 text-blue-700 border border-blue-100',
  Standard:  'bg-green-50 text-green-700 border border-green-100',
  Premium:   'bg-violet-50 text-violet-700 border border-violet-100',
};
const DEMANDE_STATUS: Record<StatutDemande, { bg: string; dot: string }> = {
  'En attente': { bg:'bg-amber-50 text-amber-700',  dot:'bg-amber-500'  },
  Confirmée:    { bg:'bg-emerald-50 text-emerald-700', dot:'bg-emerald-500' },
  Complétée:    { bg:'bg-blue-50 text-blue-700',    dot:'bg-blue-500'   },
  Annulée:      { bg:'bg-red-50 text-red-500',      dot:'bg-red-400'    },
};
const PAIEMENT_STATUS: Record<StatutPaiement, string> = {
  Payé:         'bg-emerald-50 text-emerald-700',
  'En attente': 'bg-amber-50 text-amber-700',
  Échoué:       'bg-red-50 text-red-500',
};
const AVATAR_G = [
  'from-green-500 to-emerald-600','from-blue-500 to-cyan-600',
  'from-violet-500 to-purple-600','from-amber-500 to-orange-600',
  'from-rose-500 to-pink-600',    'from-teal-500 to-green-600',
];
function aGrad(id: string) { return AVATAR_G[parseInt(id.split('-')[1]) % AVATAR_G.length]; }
function initials(nom: string, prenom: string) { return `${prenom[0]}${nom[0]}`; }
function fDate(d: string) { return new Date(d).toLocaleDateString('fr-FR', { day:'numeric', month:'short', year:'numeric' }); }
function fMoney(n: number) { return n.toLocaleString('fr-FR') + ' FCFA'; }
function forfaitById(id: number) { return FORFAITS.find(f => f.id_forfait === id); }

/* ══════════════════════════════════════════════════════════
   QR MODAL  — encode nom, prénom, forfait, ville
══════════════════════════════════════════════════════════ */

function QRModal({ client, onClose }: { client: Client; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const forfait = forfaitById(client.id_forfait);

  const qrData = [
    `Nom     : ${client.prenom} ${client.nom}`,
    `Forfait : ${forfait?.nom ?? '—'}`,
    `Ville   : ${client.ville}`,
  ].join('\n');

  const download = () => {
    const svg = ref.current?.querySelector('svg');
    if (!svg) return;
    const blob = new Blob([svg.outerHTML], { type:'image/svg+xml' });
    const url  = URL.createObjectURL(blob);
    const a    = Object.assign(document.createElement('a'), { href:url, download:`QR_${client.id_client}.svg` });
    a.click(); URL.revokeObjectURL(url);
  };

  const print = () => {
    const svg = ref.current?.querySelector('svg')?.outerHTML ?? '';
    const win = window.open('', '_blank');
    if (!win) return;
    win.document.write(`<html><head><title>QR – ${client.prenom} ${client.nom}</title>
    <style>body{font-family:sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#f9fafb}
    .c{background:white;border:1px solid #e5e7eb;border-radius:16px;padding:32px;text-align:center;width:260px}
    h2{margin:0 0 4px;font-size:17px;color:#111}p{font-size:12px;color:#6b7280;margin:3px 0}
    .b{display:inline-block;margin-top:8px;padding:3px 12px;border-radius:999px;font-size:11px;font-weight:700;background:#f0fdf4;color:#15803d;border:1px solid #bbf7d0}
    </style></head><body><div class="c">${svg}
    <h2>${client.prenom} ${client.nom}</h2>
    <p>${client.ville}</p><span class="b">${forfait?.nom}</span>
    </div></body></html>`);
    win.document.close(); win.print();
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm pointer-events-auto overflow-hidden">
          <div className="bg-gradient-to-br from-green-800 to-green-900 px-6 py-5 relative overflow-hidden">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/5 rounded-full" />
            <button onClick={onClose} className="absolute top-4 right-4 text-green-300 hover:text-white"><X className="w-5 h-5" /></button>
            <div className="relative flex items-center gap-3">
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${aGrad(client.id_client)} flex items-center justify-center text-white font-bold text-sm`}>
                {initials(client.nom, client.prenom)}
              </div>
              <div>
                <p className="text-white font-bold">{client.prenom} {client.nom}</p>
                <p className="text-green-300 text-xs mt-0.5">{client.id_client} · {forfait?.nom}</p>
              </div>
            </div>
          </div>
          <div className="p-6 flex flex-col items-center gap-4">
            <div ref={ref} className="p-4 bg-white rounded-2xl border-2 border-gray-100 shadow-inner">
              {/* <QRCodeSVG value={qrData} size={180} level="H" fgColor="#14532d" /> */}
            </div>
            <div className="w-full bg-gray-50 rounded-xl p-4 space-y-2.5 border border-gray-100">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Données encodées</p>
              {[
                { icon: Users,   val:`${client.prenom} ${client.nom}`, label:'Nom complet' },
                { icon: Package, val:forfait?.nom ?? '—',              label:'Forfait'     },
                { icon: MapPin,  val:client.ville,                     label:'Ville'       },
              ].map(({ icon:Icon, val, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-gray-700">
                  <div className="w-5 h-5 rounded-md bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-3 h-3 text-green-700" />
                  </div>
                  <span className="text-xs text-gray-500 w-16 flex-shrink-0">{label}</span>
                  <span className="font-medium">{val}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-3 w-full">
              <button onClick={print}
                className="flex-1 flex items-center justify-center gap-2 border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-semibold py-2.5 rounded-xl transition-colors">
                <Printer className="w-4 h-4" /> Imprimer
              </button>
              <button onClick={download}
                className="flex-1 flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors">
                <Download className="w-4 h-4" /> Télécharger
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ══════════════════════════════════════════════════════════
   CLIENT DETAIL MODAL
══════════════════════════════════════════════════════════ */

function ClientModal({ client, onClose, onQR }: { client:Client; onClose:()=>void; onQR:()=>void }) {
  const forfait = forfaitById(client.id_forfait);
  const demandes = DEMANDES.filter(d => d.id_client === client.id_client);
  const paiements = PAIEMENTS.filter(p => p.id_client === client.id_client);

  return (
    <>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg pointer-events-auto overflow-hidden max-h-[90vh] overflow-y-auto">
          <div className="bg-gradient-to-br from-green-800 to-green-900 px-6 py-6 relative overflow-hidden">
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-white/5 rounded-full" />
            <button onClick={onClose} className="absolute top-4 right-4 text-green-300 hover:text-white"><X className="w-5 h-5" /></button>
            <div className="relative flex items-center gap-4">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${aGrad(client.id_client)} flex items-center justify-center text-white font-bold text-xl`}>
                {initials(client.nom, client.prenom)}
              </div>
              <div>
                <h3 className="text-white font-bold text-xl">{client.prenom} {client.nom}</h3>
                <p className="text-green-300 text-sm">{client.id_client}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${PLAN_STYLE[forfait?.nom ?? 'Essentiel']}`}>{forfait?.nom}</span>
                  <span className="text-xs bg-white/15 text-white px-2.5 py-0.5 rounded-full">{client.ville}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="p-6 space-y-5">
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon:Mail,    val:client.email,  label:'Email'      },
                { icon:Phone,   val:client.numero, label:'Téléphone'  },
                { icon:MapPin,  val:client.ville,  label:'Ville'      },
                { icon:Star,    val:`${client.nombre_collecte} collectes`, label:'Total collectes' },
              ].map(({ icon:Icon, val, label }) => (
                <div key={label} className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1"><Icon className="w-3.5 h-3.5" />{label}</div>
                  <div className="text-sm font-medium text-gray-800 truncate">{val}</div>
                </div>
              ))}
            </div>

            {/* Forfait */}
            {forfait && (
              <div className="bg-green-50 border border-green-100 rounded-xl p-4">
                <div className="text-xs text-green-600 font-semibold uppercase tracking-wide mb-1">Forfait souscrit</div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-green-800">{forfait.nom}</span>
                  <span className="text-green-700 font-semibold">{fMoney(forfait.prix)}/mois</span>
                </div>
                <p className="text-xs text-green-600 mt-1">{forfait.description}</p>
              </div>
            )}

            {/* Demandes */}
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Demandes de collecte ({demandes.length})</h4>
              <div className="space-y-2">
                {demandes.map(d => (
                  <div key={d.id_demande} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100 text-sm">
                    <div>
                      <span className="font-medium text-gray-800">{d.localisation}</span>
                      <span className="text-gray-400 text-xs ml-2">{fDate(d.date_rendez_vous)}</span>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${DEMANDE_STATUS[d.statut].bg}`}>{d.statut}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Paiements */}
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Paiements ({paiements.length})</h4>
              <div className="space-y-2">
                {paiements.map(p => (
                  <div key={p.id_paiement} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100 text-sm">
                    <span className="text-gray-600 text-xs">{fDate(p.date_paiement)}</span>
                    <span className="font-semibold text-gray-800">{fMoney(p.montant)}</span>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${PAIEMENT_STATUS[p.statut]}`}>{p.statut}</span>
                  </div>
                ))}
              </div>
            </div>

            <button onClick={onQR}
              className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white font-bold text-sm py-3 rounded-xl transition-all hover:-translate-y-px shadow-md shadow-green-700/20">
              <QrCode className="w-4 h-4" /> Générer le QR code
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

/* ══════════════════════════════════════════════════════════
   SHARED COMPONENTS
══════════════════════════════════════════════════════════ */

function Toolbar({ value, onChange, placeholder }: { value:string; onChange:(v:string)=>void; placeholder:string }) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      <input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
        className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 bg-white" />
    </div>
  );
}

function Th({ children, hide }: { children: React.ReactNode; hide?: string }) {
  return (
    <th className={`text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide ${hide ?? ''}`}>
      {children}
    </th>
  );
}

function Dot({ color }: { color: string }) {
  return <span className={`w-1.5 h-1.5 rounded-full ${color} inline-block`} />;
}

function TableFooter({ count, label }: { count: number; label: string }) {
  return (
    <div className="px-5 py-3.5 border-t border-gray-50 text-xs text-gray-400">
      {count} {label}{count!==1?'s':''} affiché{count!==1?'s':''}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   MAIN ADMIN PAGE
══════════════════════════════════════════════════════════ */

type Tab = 'clients' | 'agents' | 'collectes' | 'paiements' | 'zones' | 'statistiques' | 'qrcodes';

const NAV: { id:Tab; icon:React.ElementType; label:string; count?:number }[] = [
  { id:'clients',      icon:Users,       label:'Clients',      count:CLIENTS.length    },
  { id:'agents',       icon:UserCheck,   label:'Agents',       count:AGENTS.length     },
  { id:'collectes',    icon:Truck,       label:'Collectes',    count:DEMANDES.length   },
  { id:'paiements',    icon:CreditCard,  label:'Paiements',    count:PAIEMENTS.length  },
  { id:'zones',        icon:Map,         label:'Zones',        count:ZONES.length      },
  { id:'statistiques', icon:BarChart2,   label:'Statistiques'                          },
  { id:'qrcodes',      icon:QrCode,      label:'QR Codes'                              },
];

export default function AdminPage() {
  const [tab, setTab]           = useState<Tab>('clients');
  const [search, setSearch]     = useState('');
  const [detailClient, setDetailClient] = useState<Client|null>(null);
  const [qrClient, setQrClient]         = useState<Client|null>(null);
  const [filterOpen, setFilterOpen]     = useState(false);
  const [filter, setFilter]             = useState('Tous');

  const switchTab = (t: Tab) => { setTab(t); setSearch(''); setFilter('Tous'); };

  /* ── filtered data ── */
  const q = search.toLowerCase();

  const filteredClients = CLIENTS.filter(c =>
    (`${c.prenom} ${c.nom}`.toLowerCase().includes(q) || c.email.includes(q) || c.id_client.includes(q)) &&
    (filter==='Tous' || forfaitById(c.id_forfait)?.nom===filter || c.ville===filter)
  );

  const filteredAgents = AGENTS.filter(a =>
    `${a.prenom} ${a.nom}`.toLowerCase().includes(q) || a.email.includes(q) || a.id_agent.includes(q)
  );

  const filteredDemandes = DEMANDES.filter(d =>
    d.client_nom.toLowerCase().includes(q) || d.id_demande.includes(q) || d.localisation.toLowerCase().includes(q)
  );

  const filteredPaiements = PAIEMENTS.filter(p =>
    p.client_nom.toLowerCase().includes(q) || p.id_paiement.includes(q)
  );

  /* ── KPIs for stats header ── */
  const totalRevenu = STATS.reduce((s,st)=>s+st.revenu_zone_par_mois,0);
  const totalRamassages = STATS.reduce((s,st)=>s+st.nb_ramassages_par_zone,0);

  return (
    <div className="min-h-screen bg-gray-50 flex">

      {/* ══ SIDEBAR ══ */}
      <aside className="w-60 bg-gradient-to-b from-green-900 to-green-950 flex-col fixed inset-y-0 left-0 z-30 hidden lg:flex">
        <div className="px-5 py-6 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-white/15 rounded-xl flex items-center justify-center">
              <Shield className="w-4 h-4 text-green-200" />
            </div>
            <div>
              <div className="text-white font-bold text-sm leading-none">SmartWaste</div>
              <div className="text-green-400 text-xs mt-0.5">Administration</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {NAV.map(({ id, icon:Icon, label, count }) => (
            <button key={id} onClick={() => switchTab(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                ${tab===id ? 'bg-white/15 text-white' : 'text-green-300 hover:bg-white/8 hover:text-white'}`}>
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="flex-1 text-left">{label}</span>
              {count !== undefined && (
                <span className={`text-xs px-2 py-0.5 rounded-full font-bold
                  ${tab===id ? 'bg-white/20 text-white' : 'bg-white/10 text-green-300'}`}>
                  {count}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="px-4 py-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-green-700 rounded-xl flex items-center justify-center text-white text-xs font-bold">AD</div>
            <div className="flex-1 min-w-0">
              <div className="text-white text-sm font-medium">Administrateur</div>
              <div className="text-green-400 text-xs">Super admin</div>
            </div>
            <button className="text-green-400 hover:text-white transition-colors"><LogOut className="w-4 h-4" /></button>
          </div>
        </div>
      </aside>

      {/* ══ MAIN ══ */}
      <div className="lg:ml-60 flex-1 flex flex-col min-h-screen">
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-20 shadow-sm">
          <div>
            <h1 className="font-bold text-gray-900 text-lg">{NAV.find(n=>n.id===tab)?.label}</h1>
            <p className="text-xs text-gray-400 mt-0.5">SmartWaste Cameroun · Panneau d'administration</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2.5 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-9 h-9 bg-green-700 rounded-xl flex items-center justify-center text-white text-xs font-bold">AD</div>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-4">

          {/* ══ CLIENTS ══ */}
          {tab==='clients' && (
            <>
              <div className="flex flex-col sm:flex-row gap-3">
                <Toolbar value={search} onChange={setSearch} placeholder="Rechercher un client…" />
                <div className="relative">
                  <button onClick={()=>setFilterOpen(o=>!o)}
                    className="flex items-center gap-2 text-sm border border-gray-200 px-4 py-2.5 rounded-xl hover:bg-gray-50 bg-white text-gray-600">
                    <Filter className="w-4 h-4" /> {filter} <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  {filterOpen && (
                    <div className="absolute right-0 top-full mt-1 bg-white border border-gray-100 rounded-xl shadow-xl z-10 min-w-[160px] overflow-hidden">
                      {['Tous','Essentiel','Standard','Premium','Douala','Yaoundé','Bafoussam'].map(o=>(
                        <button key={o} onClick={()=>{setFilter(o);setFilterOpen(false);}}
                          className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${filter===o?'bg-green-50 text-green-700 font-semibold':'text-gray-600 hover:bg-gray-50'}`}>
                          {o}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50/60">
                        <Th>Client</Th>
                        <Th hide="hidden md:table-cell">Contact</Th>
                        <Th hide="hidden md:table-cell">Ville</Th>
                        <Th>Forfait</Th>
                        <Th hide="hidden lg:table-cell">Collectes</Th>
                        <Th>Actions</Th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {filteredClients.map((c,i)=>{
                        const f = forfaitById(c.id_forfait);
                        return (
                          <tr key={c.id_client} className="hover:bg-gray-50/50 transition-colors">
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-3">
                                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${AVATAR_G[i%AVATAR_G.length]} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                                  {initials(c.nom,c.prenom)}
                                </div>
                                <div>
                                  <div className="font-semibold text-gray-900">{c.prenom} {c.nom}</div>
                                  <div className="text-xs text-gray-400 font-mono">{c.id_client}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-5 py-4 hidden md:table-cell">
                              <div className="text-xs text-gray-600">{c.email}</div>
                              <div className="text-xs text-gray-400">{c.numero}</div>
                            </td>
                            <td className="px-5 py-4 hidden md:table-cell">
                              <div className="flex items-center gap-1 text-xs text-gray-600"><MapPin className="w-3.5 h-3.5 text-gray-400" />{c.ville}</div>
                            </td>
                            <td className="px-5 py-4">
                              {f && <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${PLAN_STYLE[f.nom]}`}>{f.nom}</span>}
                            </td>
                            <td className="px-5 py-4 hidden lg:table-cell">
                              <div className="flex items-center gap-1 text-xs text-gray-500">
                                <Star className="w-3.5 h-3.5 text-amber-400" />{c.nombre_collecte}
                              </div>
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-1 justify-end">
                                <button onClick={()=>setDetailClient(c)} title="Voir" className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-700 transition-colors"><Eye className="w-4 h-4" /></button>
                                <button onClick={()=>setQrClient(c)}    title="QR"   className="p-1.5 hover:bg-green-50 rounded-lg text-gray-400 hover:text-green-700 transition-colors"><QrCode className="w-4 h-4" /></button>
                                <button className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-700 transition-colors"><MoreHorizontal className="w-4 h-4" /></button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <TableFooter count={filteredClients.length} label="client" />
              </div>
            </>
          )}

          {/* ══ AGENTS ══ */}
          {tab==='agents' && (
            <>
              <Toolbar value={search} onChange={setSearch} placeholder="Rechercher un agent…" />
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50/60">
                        <Th>Agent</Th>
                        <Th hide="hidden md:table-cell">Contact</Th>
                        <Th hide="hidden lg:table-cell">Date naissance</Th>
                        <Th>Collectes effectuées</Th>
                        <Th hide="hidden lg:table-cell">Demandes</Th>
                        <Th hide="hidden lg:table-cell">Zones</Th>
                        <Th hide="hidden md:table-cell">Date versement</Th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {filteredAgents.map((a,i)=>(
                        <tr key={a.id_agent} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${AVATAR_G[i%AVATAR_G.length]} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                                {initials(a.nom,a.prenom)}
                              </div>
                              <div>
                                <div className="font-semibold text-gray-900">{a.prenom} {a.nom}</div>
                                <div className="text-xs text-gray-400 font-mono">{a.id_agent}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-4 hidden md:table-cell">
                            <div className="text-xs text-gray-600">{a.email}</div>
                            <div className="text-xs text-gray-400">{a.numero_tel}</div>
                          </td>
                          <td className="px-5 py-4 hidden lg:table-cell text-xs text-gray-500">{fDate(a.date_naissance)}</td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-800">
                              <Truck className="w-3.5 h-3.5 text-green-600" />{a.nombre_collecte_effectue}
                            </div>
                          </td>
                          <td className="px-5 py-4 hidden lg:table-cell text-xs text-gray-600">{a.nombre_demande}</td>
                          <td className="px-5 py-4 hidden lg:table-cell">
                            <div className="flex flex-wrap gap-1">
                              {a.zones.map(z=>{
                                const zone = ZONES.find(zn=>zn.id_zone===z);
                                return zone ? <span key={z} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{zone.nom}</span> : null;
                              })}
                            </div>
                          </td>
                          <td className="px-5 py-4 hidden md:table-cell text-xs text-gray-500">{fDate(a.date_versement)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <TableFooter count={filteredAgents.length} label="agent" />
              </div>
            </>
          )}

          {/* ══ COLLECTES (DemandeCollecte) ══ */}
          {tab==='collectes' && (
            <>
              <Toolbar value={search} onChange={setSearch} placeholder="Rechercher une demande de collecte…" />
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50/60">
                        <Th>ID</Th>
                        <Th>Client</Th>
                        <Th hide="hidden md:table-cell">Localisation</Th>
                        <Th hide="hidden lg:table-cell">Quantité</Th>
                        <Th hide="hidden lg:table-cell">RDV</Th>
                        <Th hide="hidden lg:table-cell">Agent</Th>
                        <Th>Statut</Th>
                        <Th>Actions</Th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {filteredDemandes.map(d=>{
                        const agent = d.id_agent ? AGENTS.find(a=>a.id_agent===d.id_agent) : null;
                        const st = DEMANDE_STATUS[d.statut];
                        return (
                          <tr key={d.id_demande} className="hover:bg-gray-50/50 transition-colors">
                            <td className="px-5 py-4 font-mono text-xs text-gray-400">{d.id_demande}</td>
                            <td className="px-5 py-4 font-semibold text-gray-900">{d.client_nom}</td>
                            <td className="px-5 py-4 text-xs text-gray-600 hidden md:table-cell">{d.localisation}</td>
                            <td className="px-5 py-4 text-xs text-gray-500 hidden lg:table-cell">{d.quantite}</td>
                            <td className="px-5 py-4 text-xs text-gray-500 hidden lg:table-cell">{fDate(d.date_rendez_vous)}</td>
                            <td className="px-5 py-4 hidden lg:table-cell">
                              {agent
                                ? <span className="text-xs text-gray-600">{agent.prenom} {agent.nom}</span>
                                : <span className="text-xs text-gray-300 italic">Non affecté</span>}
                            </td>
                            <td className="px-5 py-4">
                              <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${st.bg}`}>
                                <Dot color={st.dot} /> {d.statut}
                              </span>
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-1 justify-end">
                                <button title="Valider" className="p-1.5 hover:bg-emerald-50 rounded-lg text-gray-400 hover:text-emerald-600 transition-colors"><CheckCircle2 className="w-4 h-4" /></button>
                                <button title="Annuler" className="p-1.5 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-500 transition-colors"><Ban className="w-4 h-4" /></button>
                                <button className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 transition-colors"><MoreHorizontal className="w-4 h-4" /></button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <TableFooter count={filteredDemandes.length} label="demande" />
              </div>
            </>
          )}

          {/* ══ PAIEMENTS ══ */}
          {tab==='paiements' && (
            <>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { label:'Total encaissé',  value:fMoney(PAIEMENTS.filter(p=>p.statut==='Payé').reduce((s,p)=>s+p.montant,0)), icon:TrendingUp,  color:'text-green-700', bg:'bg-green-50' },
                  { label:'En attente',       value:fMoney(PAIEMENTS.filter(p=>p.statut==='En attente').reduce((s,p)=>s+p.montant,0)), icon:Clock, color:'text-amber-700',bg:'bg-amber-50' },
                  { label:'Échoués',          value:fMoney(PAIEMENTS.filter(p=>p.statut==='Échoué').reduce((s,p)=>s+p.montant,0)),   icon:Ban,   color:'text-red-600',  bg:'bg-red-50'   },
                ].map(({ label,value,icon:Icon,color,bg })=>(
                  <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4">
                    <div className={`w-11 h-11 ${bg} ${color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-lg font-bold text-gray-900">{value}</div>
                      <div className="text-xs text-gray-500">{label}</div>
                    </div>
                  </div>
                ))}
              </div>

              <Toolbar value={search} onChange={setSearch} placeholder="Rechercher un paiement…" />
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50/60">
                        <Th>ID Paiement</Th>
                        <Th>Client</Th>
                        <Th>Forfait</Th>
                        <Th hide="hidden md:table-cell">Date</Th>
                        <Th>Montant</Th>
                        <Th>Statut</Th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {filteredPaiements.map(p=>{
                        const f = forfaitById(p.id_forfait);
                        return (
                          <tr key={p.id_paiement} className="hover:bg-gray-50/50 transition-colors">
                            <td className="px-5 py-4 font-mono text-xs text-gray-400">{p.id_paiement}</td>
                            <td className="px-5 py-4 font-semibold text-gray-900">{p.client_nom}</td>
                            <td className="px-5 py-4">
                              {f && <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${PLAN_STYLE[f.nom]}`}>{f.nom}</span>}
                            </td>
                            <td className="px-5 py-4 text-xs text-gray-500 hidden md:table-cell">{fDate(p.date_paiement)}</td>
                            <td className="px-5 py-4 font-bold text-gray-800">{fMoney(p.montant)}</td>
                            <td className="px-5 py-4">
                              <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${PAIEMENT_STATUS[p.statut]}`}>
                                <Dot color={p.statut==='Payé'?'bg-emerald-500':p.statut==='En attente'?'bg-amber-500':'bg-red-400'} />
                                {p.statut}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <TableFooter count={filteredPaiements.length} label="paiement" />
              </div>
            </>
          )}

          {/* ══ ZONES ══ */}
          {tab==='zones' && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ZONES.map(z=>{
                const zAgents = AGENTS.filter(a=>a.zones.includes(z.id_zone));
                const zStats  = STATS.find(s=>s.zone_id===z.id_zone);
                return (
                  <div key={z.id_zone} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="font-bold text-gray-900">{z.nom}</div>
                        <div className="text-xs text-gray-400 font-mono mt-0.5">{z.id_zone}</div>
                      </div>
                      <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
                        <Map className="w-5 h-5 text-green-700" />
                      </div>
                    </div>
                    <div className="space-y-2 text-sm mb-4">
                      <div className="flex items-center gap-2 text-gray-600"><MapPin className="w-3.5 h-3.5 text-gray-400" />{z.ville}</div>
                      <div className="flex items-center gap-2 text-gray-600"><BarChart2 className="w-3.5 h-3.5 text-gray-400" />Surface : {z.dimension}</div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-center mb-4">
                      <div className="bg-gray-50 rounded-xl py-2">
                        <div className="font-bold text-gray-900">{zStats?.nb_clients_par_zone ?? 0}</div>
                        <div className="text-xs text-gray-400">Clients</div>
                      </div>
                      <div className="bg-gray-50 rounded-xl py-2">
                        <div className="font-bold text-gray-900">{zAgents.length}</div>
                        <div className="text-xs text-gray-400">Agents</div>
                      </div>
                    </div>
                    <div className="border-t border-gray-50 pt-3">
                      <div className="text-xs text-gray-500 mb-1.5">Agents affectés</div>
                      <div className="flex flex-wrap gap-1">
                        {zAgents.length === 0
                          ? <span className="text-xs text-gray-300 italic">Aucun agent</span>
                          : zAgents.map(a=>(
                              <span key={a.id_agent} className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full border border-green-100">
                                {a.prenom} {a.nom}
                              </span>
                            ))
                        }
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ══ STATISTIQUES ══ */}
          {tab==='statistiques' && (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label:'Clients total',    value:CLIENTS.length,       icon:Users,      bg:'bg-blue-50',   fg:'text-blue-700'   },
                  { label:'Agents total',     value:AGENTS.length,        icon:UserCheck,  bg:'bg-violet-50', fg:'text-violet-700' },
                  { label:'Revenu mensuel',   value:fMoney(totalRevenu),  icon:TrendingUp, bg:'bg-green-50',  fg:'text-green-700'  },
                  { label:'Ramassages total', value:totalRamassages,      icon:Truck,      bg:'bg-amber-50',  fg:'text-amber-700'  },
                ].map(({ label,value,icon:Icon,bg,fg })=>(
                  <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col gap-3">
                    <div className={`w-11 h-11 ${bg} ${fg} rounded-xl flex items-center justify-center`}><Icon className="w-5 h-5" /></div>
                    <div>
                      <div className="text-xl font-bold text-gray-900">{value}</div>
                      <div className="text-sm text-gray-400">{label}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-50">
                  <h3 className="font-semibold text-gray-800">Statistiques par zone</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50/60">
                        <Th>Zone</Th>
                        <Th>Clients</Th>
                        <Th>Agents</Th>
                        <Th>Ramassages</Th>
                        <Th>Revenu mensuel</Th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {STATS.map(s=>(
                        <tr key={s.id_stat} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-5 py-4">
                            <div className="font-semibold text-gray-900">{s.zone_nom}</div>
                            <div className="text-xs text-gray-400 font-mono">{s.zone_id}</div>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-1.5 text-sm">
                              <div className="w-2 h-2 rounded-full bg-blue-400" />
                              {s.nb_clients_par_zone}
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-1.5 text-sm">
                              <div className="w-2 h-2 rounded-full bg-violet-400" />
                              {s.nb_agents_par_zone}
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-1.5 text-sm">
                              <div className="w-2 h-2 rounded-full bg-amber-400" />
                              {s.nb_ramassages_par_zone}
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-1.5 font-semibold text-green-700">
                              <ArrowUpRight className="w-4 h-4" />
                              {fMoney(s.revenu_zone_par_mois)}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* ══ QR CODES ══ */}
          {tab==='qrcodes' && (
            <>
              <div className="bg-gradient-to-r from-green-800 to-green-700 rounded-2xl p-5 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-white text-lg">Génération de QR Codes</h3>
                  <p className="text-green-200 text-sm mt-0.5">
                    Encode : <strong className="text-white">Nom complet</strong>, <strong className="text-white">Forfait</strong> et <strong className="text-white">Ville</strong> de chaque client.
                  </p>
                </div>
                <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <QrCode className="w-6 h-6 text-green-200" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {CLIENTS.map((c,i)=>{
                  const f = forfaitById(c.id_forfait);
                  return (
                    <div key={c.id_client} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow flex flex-col">
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${AVATAR_G[i%AVATAR_G.length]} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                          {initials(c.nom,c.prenom)}
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-gray-900 truncate">{c.prenom} {c.nom}</div>
                          <div className="text-xs text-gray-400 font-mono">{c.id_client}</div>
                        </div>
                      </div>
                      <div className="flex-1 space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-xs text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
                          <Users className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                          <span className="truncate font-medium">{c.prenom} {c.nom}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
                          <Package className="w-3.5 h-3.5 text-violet-400 flex-shrink-0" />
                          <span>Forfait <strong>{f?.nom}</strong></span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
                          <MapPin className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                          <span>{c.ville}</span>
                        </div>
                      </div>
                      <button onClick={()=>setQrClient(c)}
                        className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white text-sm font-bold py-2.5 rounded-xl transition-all hover:-translate-y-px shadow-sm shadow-green-700/20">
                        <QrCode className="w-4 h-4" /> Générer le QR code
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </main>
      </div>

      {/* ══ MODALS ══ */}
      {detailClient && !qrClient && (
        <ClientModal
          client={detailClient}
          onClose={()=>setDetailClient(null)}
          onQR={()=>{ setQrClient(detailClient); setDetailClient(null); }}
        />
      )}
      {qrClient && (
        <QRModal client={qrClient} onClose={()=>setQrClient(null)} />
      )}
    </div>
  );
}
