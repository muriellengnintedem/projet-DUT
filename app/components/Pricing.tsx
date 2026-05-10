"use client";

import { useState } from 'react';
import { Check, Trash2, Package, Sparkles, ArrowRight, Zap, Shield, CreditCard } from 'lucide-react';

const plans = [
  {
    name: 'Essentiel',
    price: { monthly: '3 000', yearly: '2 500' },
    description: 'Parfait pour les petits ménages',
    icon: Trash2,
    popular: false,
    accentColor: 'from-blue-500 to-cyan-500',
    lightBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    borderHover: 'hover:border-blue-200',
    features: [
      '1 passage par semaine',
      "Jusqu'à 2 sacs poubelle (50L)",
      '10 sacs poubelle gratuits/mois',
      'Collecte standard',
      'Support par email',
    ],
    missing: ['Rappel SMS', 'Collecte à la demande', 'Rapport mensuel'],
  },
  {
    name: 'Standard',
    price: { monthly: '5 000', yearly: '4 200' },
    description: 'Idéal pour les familles',
    icon: Package,
    popular: true,
    accentColor: 'from-green-600 to-emerald-500',
    lightBg: 'bg-green-50',
    iconColor: 'text-green-700',
    borderHover: 'hover:border-green-300',
    features: [
      '2 passages par semaine',
      "Jusqu'à 4 sacs poubelle (50L)",
      '20 sacs poubelle gratuits/mois',
      'Collecte prioritaire',
      'Support téléphonique',
      'Rappel SMS avant collecte',
    ],
    missing: ['Collecte à la demande', 'Rapport mensuel'],
  },
  {
    name: 'Premium',
    price: { monthly: '10 000', yearly: '8 500' },
    description: 'Grandes familles & commerces',
    icon: Sparkles,
    popular: false,
    accentColor: 'from-violet-600 to-purple-500',
    lightBg: 'bg-violet-50',
    iconColor: 'text-violet-600',
    borderHover: 'hover:border-violet-200',
    features: [
      '3 passages par semaine',
      "Jusqu'à 8 sacs poubelle (50L)",
      '40 sacs poubelle gratuits/mois',
      'Collecte express (24h)',
      'Support prioritaire 7j/7',
      'Rappel SMS avant collecte',
      'Collecte à la demande (2x/mois)',
      'Rapport mensuel de recyclage',
    ],
    missing: [],
  },
];

const perks = [
  { icon: Package,    color: 'bg-green-100 text-green-700',  title: 'Sacs inclus',       desc: 'Sacs poubelle livrés chaque mois sans frais supplémentaires.' },
  { icon: Shield,     color: 'bg-blue-100 text-blue-700',    title: 'Sans engagement',    desc: 'Résiliez ou changez de forfait à tout moment, sans pénalité.' },
  { icon: CreditCard, color: 'bg-violet-100 text-violet-700',title: 'Paiement flexible',  desc: 'Mobile Money, Orange Money ou espèces selon votre préférence.' },
];

export function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="forfaits" className="py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* ── Header ── */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 uppercase tracking-widest">
            <Package className="w-3.5 h-3.5" />
            Nos Forfaits
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-4">
            Simple, transparent,{' '}
            <span className="text-green-700">sans surprise</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8">
            Tous nos forfaits incluent des sacs poubelle gratuits et un impact positif sur l'environnement à Douala.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-3 bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => setYearly(false)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${!yearly ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Mensuel
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${yearly ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Annuel
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">-15%</span>
            </button>
          </div>
        </div>

        {/* ── Cards ── */}
        <div className="grid md:grid-cols-3 gap-6 mb-16 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border-2 transition-all duration-300
                ${plan.popular
                  ? 'border-green-500 shadow-2xl shadow-green-100'
                  : `border-gray-100 shadow-sm ${plan.borderHover}`}
              `}
            >
              {/* Popular ribbon */}
              {plan.popular && (
                <div className="absolute -top-px left-0 right-0 h-1 bg-gradient-to-r from-green-600 to-emerald-400 rounded-t-2xl" />
              )}
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 bg-green-700 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                    <Zap className="w-3 h-3" /> Plus populaire
                  </span>
                </div>
              )}

              {/* Card top */}
              <div className="p-7 pb-6">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${plan.lightBg} ${plan.iconColor} mb-5`}>
                  <plan.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{plan.name}</h3>
                <p className="text-sm text-gray-500 mb-6">{plan.description}</p>

                <div className="flex items-end gap-1">
                  <span className={`text-4xl font-extrabold bg-gradient-to-r ${plan.accentColor} bg-clip-text text-transparent`}>
                    {yearly ? plan.price.yearly : plan.price.monthly}
                  </span>
                  <span className="text-gray-400 text-sm mb-1 ml-1">FCFA / mois</span>
                </div>
                {yearly && (
                  <p className="text-xs text-green-600 font-medium mt-1">Facturé annuellement</p>
                )}
              </div>

              {/* Divider */}
              <div className="mx-7 border-t border-gray-100" />

              {/* Features */}
              <div className="p-7 flex-1">
                <ul className="space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-gray-700">
                      <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-green-700" />
                      </span>
                      {f}
                    </li>
                  ))}
                  {plan.missing.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-gray-300 line-through">
                      <span className="w-5 h-5 rounded-full bg-gray-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-gray-300" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="px-7 pb-7">
                <button
                  onClick={() => document.getElementById('demande')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`w-full py-3 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 group
                    ${plan.popular
                      ? 'bg-green-700 hover:bg-green-800 text-white shadow-lg shadow-green-700/25 hover:-translate-y-0.5'
                      : 'bg-gray-50 hover:bg-gray-100 text-gray-800 border border-gray-200 hover:border-gray-300'
                    }`}
                >
                  {plan.popular ? 'Commencer maintenant' : 'Choisir ce forfait'}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ── Perks ── */}
        <div className="grid md:grid-cols-3 gap-5 mb-16">
          {perks.map(({ icon: Icon, color, title, desc }) => (
            <div key={title} className="flex items-start gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100">
              <div className={`w-11 h-11 rounded-xl ${color} flex items-center justify-center flex-shrink-0`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold text-gray-900 text-sm mb-1">{title}</div>
                <div className="text-xs text-gray-500 leading-relaxed">{desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Custom plan ── */}
        <div className="relative rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-800 to-green-900" />
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/5 rounded-full" />
          <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-white/5 rounded-full" />
          <div className="relative px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div>
              <div className="text-xs text-green-300 font-semibold uppercase tracking-widest mb-2">Entreprises & immeubles</div>
              <h3 className="text-2xl font-bold text-white mb-2">Besoin d'un forfait sur mesure ?</h3>
              <p className="text-green-200 text-sm max-w-lg">
                Pour les entreprises, résidences ou besoins spécifiques, contactez-nous pour un devis personnalisé adapté à votre volume.
              </p>
            </div>
            <button
              onClick={() => document.getElementById('demande')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex-shrink-0 inline-flex items-center gap-2 bg-white text-green-800 font-bold text-sm px-6 py-3 rounded-xl hover:bg-green-50 transition-colors shadow-lg group"
            >
              Demander un devis
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}