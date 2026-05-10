"use client";

import { useState } from 'react';
import { Calendar, MapPin, Send, User, Mail, Phone, Package, FileText, ChevronDown, CheckCircle2, Clock, Truck } from 'lucide-react';
import { toast } from 'sonner';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

const wasteTypes = [
  { value: 'recyclables',   label: 'Déchets recyclables', icon: '♻️' },
  { value: 'organiques',    label: 'Déchets organiques',  icon: '🍂' },
  { value: 'encombrants',   label: 'Encombrants',         icon: '📦' },
  { value: 'verts',         label: 'Déchets verts',       icon: '🍃' },
  { value: 'electroniques', label: 'Déchets électroniques',icon: '💻' },
  { value: 'autre',         label: 'Autre',               icon: '🗂️' },
];

const steps = [
  { icon: FileText, label: 'Remplissez le formulaire',  desc: 'Indiquez vos coordonnées et le type de déchets' },
  { icon: Clock,    label: 'Confirmation rapide',        desc: 'Nous vous contactons sous 24h pour confirmer'   },
  { icon: Truck,    label: 'Collecte programmée',        desc: "Notre équipe vient récupérer vos déchets"       },
];

const EMPTY = { name: '', email: '', phone: '', address: '', wasteType: '', quantity: '', date: '', notes: '' };

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
        {label}{required && <span className="text-red-400 ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputCls = "w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition placeholder:text-gray-300";

export function CollectionForm() {
  const [formData, setFormData] = useState(EMPTY);
  const [typeOpen, setTypeOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const set = (k: string, v: string) => setFormData(p => ({ ...p, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success('Demande envoyée avec succès !', {
      description: 'Notre équipe vous contactera dans les plus brefs délais.',
    });
    setTimeout(() => {
      setFormData(EMPTY);
      setSubmitted(false);
    }, 3000);
  };

  const selectedType = wasteTypes.find(t => t.value === formData.wasteType);

  return (
    <section id="demande" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 uppercase tracking-widest">
            <Send className="w-3.5 h-3.5" />
            Formulaire de demande
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-4">
            Demandez une <span className="text-green-700">collecte</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Remplissez le formulaire ci-dessous et nous organiserons la collecte de vos déchets rapidement.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">

          {/* ── Form ── */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

              {/* Form header band */}
              <div className="bg-gradient-to-r from-green-800 to-green-700 px-8 py-5 flex items-center justify-between">
                <div>
                  <h3 className="text-white font-bold text-lg">Informations de collecte</h3>
                  <p className="text-green-200 text-sm mt-0.5">Les champs marqués * sont obligatoires</p>
                </div>
                <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center">
                  <Package className="w-5 h-5 text-green-100" />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-5">

                {/* Row 1 */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Nom complet" required>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                      <input className={`${inputCls} pl-10`} value={formData.name}
                        onChange={e => set('name', e.target.value)} placeholder="Jean Dupont" required />
                    </div>
                  </Field>
                  <Field label="Email" required>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                      <input className={`${inputCls} pl-10`} type="email" value={formData.email}
                        onChange={e => set('email', e.target.value)} placeholder="jean@exemple.com" required />
                    </div>
                  </Field>
                </div>

                {/* Row 2 */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Téléphone" required>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                      <input className={`${inputCls} pl-10`} type="tel" value={formData.phone}
                        onChange={e => set('phone', e.target.value)} placeholder="+237 6 XX XX XX XX" required />
                    </div>
                  </Field>
                  <Field label="Date souhaitée" required>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none" />
                      <input className={`${inputCls} pl-10`} type="date" value={formData.date}
                        onChange={e => set('date', e.target.value)} required />
                    </div>
                  </Field>
                </div>

                {/* Address */}
                <Field label="Adresse de collecte" required>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                    <input className={`${inputCls} pl-10`} value={formData.address}
                      onChange={e => set('address', e.target.value)} placeholder="Ex: Akwa, Bonanjo, Bonapriso…" required />
                  </div>
                </Field>

                {/* Row 3 */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Type de déchets" required>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setTypeOpen(o => !o)}
                        className={`${inputCls} flex items-center justify-between text-left ${!selectedType ? 'text-gray-300' : 'text-gray-800'}`}
                      >
                        <span>{selectedType ? `${selectedType.icon} ${selectedType.label}` : 'Sélectionnez le type'}</span>
                        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${typeOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {typeOpen && (
                        <div className="absolute z-20 left-0 right-0 top-full mt-1 bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden">
                          {wasteTypes.map(t => (
                            <button key={t.value} type="button"
                              onClick={() => { set('wasteType', t.value); setTypeOpen(false); }}
                              className={`w-full text-left px-4 py-2.5 text-sm flex items-center gap-2.5 transition-colors
                                ${formData.wasteType === t.value ? 'bg-green-50 text-green-800 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                            >
                              <span>{t.icon}</span> {t.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </Field>
                  <Field label="Quantité estimée">
                    <input className={inputCls} value={formData.quantity}
                      onChange={e => set('quantity', e.target.value)} placeholder="ex: 2 sacs, 5 cartons…" />
                  </Field>
                </div>

                {/* Notes */}
                <Field label="Notes supplémentaires">
                  <textarea className={`${inputCls} resize-none`} rows={3} value={formData.notes}
                    onChange={e => set('notes', e.target.value)} placeholder="Informations complémentaires…" />
                </Field>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitted}
                  className={`w-full py-3.5 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2
                    ${submitted
                      ? 'bg-emerald-500 text-white cursor-default'
                      : 'bg-green-700 hover:bg-green-800 text-white shadow-lg shadow-green-700/25 hover:-translate-y-0.5'}`}
                >
                  {submitted
                    ? <><CheckCircle2 className="w-5 h-5" /> Demande envoyée !</>
                    : <><Send className="w-5 h-5" /> Envoyer la demande</>}
                </button>
              </form>
            </div>
          </div>

          {/* ── Side ── */}
          <div className="lg:col-span-2 flex flex-col gap-5">

            {/* Image */}
            <div className="rounded-2xl overflow-hidden shadow-lg aspect-video">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1729162090613-b74571e233ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWN5Y2xpbmclMjB3YXN0ZSUyMGNvbGxlY3Rpb258ZW58MXx8fHwxNzY4ODgwMjc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Collecte de déchets"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Steps */}
            <div className="bg-gradient-to-br from-green-800 to-green-900 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute -top-6 -right-6 w-28 h-28 bg-white/5 rounded-full" />
              <div className="absolute -bottom-6 -left-4 w-20 h-20 bg-white/5 rounded-full" />
              <div className="relative">
                <h3 className="text-white font-bold text-base mb-5">Comment ça marche ?</h3>
                <div className="space-y-5">
                  {steps.map(({ icon: Icon, label, desc }, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="flex flex-col items-center flex-shrink-0">
                        <div className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center text-white text-xs font-bold">
                          {i + 1}
                        </div>
                        {i < steps.length - 1 && (
                          <div className="w-px h-5 bg-white/10 mt-1" />
                        )}
                      </div>
                      <div className="pb-1">
                        <div className="text-white font-semibold text-sm">{label}</div>
                        <div className="text-green-300 text-xs mt-0.5 leading-relaxed">{desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 text-center">
                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Calendar className="w-5 h-5 text-green-700" />
                </div>
                <div className="text-2xl font-bold text-green-700">24h</div>
                <div className="text-xs text-gray-500 mt-0.5">Délai de réponse</div>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 text-center">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <MapPin className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-blue-600">50km</div>
                <div className="text-xs text-gray-500 mt-0.5">Zone couverte</div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}