"use client";

import { Leaf, Truck, ShoppingBag, Wallet, ArrowRight, Play } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export function Hero() {
  return (
    <section id="accueil" className="relative bg-gradient-to-br from-green-50 to-blue-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full">
              <Leaf className="w-4 h-4" />
              <span className="text-sm">Service de collecte intelligent</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl text-foreground leading-tight">
              Votre collecte de déchets{' '}
              <span className="text-primary">simplifiée à Douala</span>
            </h1>

            <p className="text-lg text-muted-foreground">
              Abonnez-vous dès aujourd'hui et bénéficiez d'un service de collecte professionnel à domicile.
              Sacs poubelle inclus, paiement flexible et contribution à un environnement plus propre.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              {/* Primary CTA */}
              <button
                onClick={() => scrollTo('forfaits')}
                className="
                  group relative inline-flex items-center justify-center gap-2
                  bg-green-700 hover:bg-green-800 active:bg-green-900
                  text-white font-semibold text-base
                  px-7 py-3.5 rounded-xl
                  shadow-lg shadow-green-700/30 hover:shadow-xl hover:shadow-green-700/40
                  transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0
                  overflow-hidden
                "
              >
                <Wallet className="w-5 h-5 flex-shrink-0" />
                Voir nos forfaits
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                {/* shine effect */}
                <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-xl" />
              </button>

              {/* Secondary CTA */}
              <button
                onClick={() => scrollTo('services')}
                className="
                  group inline-flex items-center justify-center gap-2
                  bg-white hover:bg-green-50 active:bg-green-100
                  text-green-800 font-semibold text-base
                  px-7 py-3.5 rounded-xl
                  border-2 border-green-200 hover:border-green-400
                  shadow-sm hover:shadow-md
                  transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0
                "
              >
                <span className="w-7 h-7 rounded-full bg-green-100 group-hover:bg-green-200 flex items-center justify-center transition-colors flex-shrink-0">
                  <Play className="w-3 h-3 text-green-700 translate-x-0.5" />
                </span>
                Comment ça marche ?
              </button>
            </div>

            {/* Feature cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8">
              <button
                onClick={() => scrollTo('demande')}
                className="
                  group flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm
                  hover:shadow-md hover:-translate-y-0.5 active:translate-y-0
                  border border-transparent hover:border-green-100
                  transition-all duration-200 text-left w-full
                "
              >
                <div className="w-10 h-10 bg-green-100 group-hover:bg-green-200 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors">
                  <ShoppingBag className="w-5 h-5 text-green-700" />
                </div>
                <div className="text-sm">
                  <div className="font-medium">Sacs gratuits</div>
                  <div className="text-muted-foreground">Inclus chaque mois</div>
                </div>
              </button>

              <button
                onClick={() => scrollTo('services')}
                className="
                  group flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm
                  hover:shadow-md hover:-translate-y-0.5 active:translate-y-0
                  border border-transparent hover:border-blue-100
                  transition-all duration-200 text-left w-full
                "
              >
                <div className="w-10 h-10 bg-blue-100 group-hover:bg-blue-200 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors">
                  <Truck className="w-5 h-5 text-blue-700" />
                </div>
                <div className="text-sm">
                  <div className="font-medium">Collecte régulière</div>
                  <div className="text-muted-foreground">Selon votre forfait</div>
                </div>
              </button>

              <button
                onClick={() => scrollTo('forfaits')}
                className="
                  group flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm
                  hover:shadow-md hover:-translate-y-0.5 active:translate-y-0
                  border border-transparent hover:border-purple-100
                  transition-all duration-200 text-left w-full
                "
              >
                <div className="w-10 h-10 bg-purple-100 group-hover:bg-purple-200 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors">
                  <Wallet className="w-5 h-5 text-purple-700" />
                </div>
                <div className="text-sm">
                  <div className="font-medium">Paiement simple</div>
                  <div className="text-muted-foreground">Mobile Money</div>
                </div>
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1767707724334-785259e6c9a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnZpcm9ubWVudCUyMGdyZWVuJTIwbmF0dXJlfGVufDF8fHx8MTc2ODg4MDI4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Environnement vert"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 border border-border">
              <div className="text-center">
                <div className="text-sm text-muted-foreground mb-1">À partir de</div>
                <div className="text-2xl text-primary mb-1">3 000 FCFA</div>
                <div className="text-xs text-muted-foreground">par mois</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
