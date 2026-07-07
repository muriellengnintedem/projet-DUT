"use client";

import { useState } from "react";
import { Map, Maximize2, FileEdit, CheckCircle2, ChevronDown } from "lucide-react";
import { cn } from "../ui/utils";

/* ─── Types ─── */

export interface ReportFormData {
  weight: string;
  wasteType: string;
  observations: string;
}

interface MapCardProps {
  title?: string;
  currentAddress?: string;
  wasteTypes?: string[];
  onSubmitReport?: (data: ReportFormData) => void;
  onExpand?: () => void;
  className?: string;
}

/* ─── Field styles (shared) ─── */

const INPUT_CLASS = [
  "w-full rounded-xl border border-gray-200 bg-white",
  "px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-300",
  "hover:border-gray-300 transition-colors duration-150",
  "focus:outline-none focus:ring-2 focus:ring-green-100 focus:border-green-400",
].join(" ");

const LABEL_CLASS =
  "block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5";

/* ─── Component ─── */

export function MapCard({
  title = "Itinéraire en temps réel",
  currentAddress = "42 Rue de l'Écologie",
  wasteTypes = ["Organique", "Recyclable", "Verre", "Papier", "Autre"],
  onSubmitReport,
  onExpand,
  className,
}: MapCardProps) {
  const [weight,       setWeight]       = useState("");
  const [wasteType,    setWasteType]    = useState(wasteTypes[0] ?? "");
  const [observations, setObservations] = useState("");
  const [submitting,   setSubmitting]   = useState(false);
  const [submitted,    setSubmitted]    = useState(false);

  const handleSubmit = async () => {
    if (submitting || submitted) return;
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1000));
    onSubmitReport?.({ weight, wasteType, observations });
    setSubmitting(false);
    setSubmitted(true);
    setWeight(""); setObservations("");
    setTimeout(() => setSubmitted(false), 2500);
  };

  return (
    <div
      className={cn(
        "bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col",
        className
      )}
    >
      {/* ── Card header ── */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Map className="h-5 w-5 text-green-700" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
        </div>
        <button
          type="button"
          onClick={onExpand}
          aria-label="Agrandir la carte"
          className="flex items-center gap-1.5 text-sm font-semibold text-green-700 hover:text-green-900 transition-colors focus:outline-none focus-visible:underline"
        >
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
          Agrandir
        </button>
      </div>

      {/* ── Map area ── */}
      <div
        className="relative flex-1"
        style={{
          minHeight: 510,
          background:
            "linear-gradient(145deg, #5A8A72 0%, #3D6B57 40%, #2A5040 100%)",
        }}
      >
        {/* Road network overlay */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ opacity: 0.09 }}
          preserveAspectRatio="none"
        >
          <line x1="0"   y1="26%" x2="100%" y2="24%" stroke="white" strokeWidth="2.5" />
          <line x1="0"   y1="56%" x2="100%" y2="58%" stroke="white" strokeWidth="1.5" />
          <line x1="0"   y1="79%" x2="100%" y2="77%" stroke="white" strokeWidth="1"   />
          <line x1="20%" y1="0"   x2="18%"  y2="100%" stroke="white" strokeWidth="1.5" />
          <line x1="53%" y1="0"   x2="55%"  y2="100%" stroke="white" strokeWidth="2.5" />
          <line x1="79%" y1="0"   x2="77%"  y2="100%" stroke="white" strokeWidth="1"   />
        </svg>

        {/* ── Rapport de Collecte form overlay ── */}
        <div
          className={cn(
            "absolute bottom-5 left-5",
            "w-[calc(100%-40px)] sm:w-[300px]",
            "bg-white rounded-2xl shadow-2xl p-5 flex flex-col gap-4"
          )}
        >
          {/* Form header */}
          <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
            <div className="h-9 w-9 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
              <FileEdit className="h-4 w-4 text-green-700" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-gray-900 leading-snug">
                Rapport de Collecte
              </p>
              <p className="text-xs text-gray-400 truncate mt-0.5">{currentAddress}</p>
            </div>
          </div>

          {/* Poids estimé */}
          <div>
            <label htmlFor="report-weight" className={LABEL_CLASS}>
              Poids estimé (kg)
            </label>
            <input
              id="report-weight"
              type="number"
              min="0"
              placeholder="Ex: 45"
              value={weight}
              onChange={e => setWeight(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          {/* Type de déchets */}
          <div>
            <label htmlFor="report-type" className={LABEL_CLASS}>
              Type de déchets
            </label>
            <div className="relative">
              <select
                id="report-type"
                value={wasteType}
                onChange={e => setWasteType(e.target.value)}
                className={cn(INPUT_CLASS, "appearance-none pr-9 cursor-pointer")}
              >
                {wasteTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <ChevronDown
                className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Observations */}
          <div>
            <label htmlFor="report-obs" className={LABEL_CLASS}>
              Observations / Incidents
            </label>
            <textarea
              id="report-obs"
              placeholder="Signaler un bac endommagé, accès difficile..."
              value={observations}
              onChange={e => setObservations(e.target.value)}
              rows={3}
              className={cn(INPUT_CLASS, "resize-none")}
            />
          </div>

          {/* Submit */}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className={cn(
              "w-full flex items-center justify-center gap-2 py-3 rounded-xl",
              "text-sm font-bold text-white transition-all duration-200",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2",
              submitted
                ? "bg-green-500 cursor-default"
                : submitting
                  ? "bg-green-500 cursor-not-allowed opacity-80"
                  : "bg-green-600 hover:bg-green-700 active:scale-[0.98] shadow-sm hover:shadow"
            )}
          >
            {submitting ? (
              <>
                <svg className="animate-spin h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Envoi en cours…
              </>
            ) : submitted ? (
              <>
                <CheckCircle2 className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                Rapport envoyé !
              </>
            ) : (
              <>
                <CheckCircle2 className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                Soumettre le rapport
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MapCard;