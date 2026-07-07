"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Recycle, Trash2, Package, Home, Building2, Factory } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Collecte Résidentielle',
    description: 'Service de collecte régulière pour les particuliers. Tri sélectif et recyclage garantis.',
    color: 'bg-green-100 text-green-700',
  },
  {
    icon: Building2,
    title: 'Collecte Commerciale',
    description: 'Solutions adaptées aux commerces et bureaux. Collecte fréquente et flexible.',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    icon: Factory,
    title: 'Collecte Industrielle',
    description: 'Service professionnel pour les sites industriels. Gestion des déchets spéciaux.',
    color: 'bg-amber-100 text-amber-700',
  },
  {
    icon: Recycle,
    title: 'Recyclage',
    description: 'Tri et valorisation des déchets recyclables. Contribution à l\'économie circulaire.',
    color: 'bg-emerald-100 text-emerald-700',
  },
  {
    icon: Package,
    title: 'Déchets Encombrants',
    description: 'Collecte des objets volumineux sur demande. Service ponctuel et rapide.',
    color: 'bg-purple-100 text-purple-700',
  },
  {
    icon: Trash2,
    title: 'Déchets Verts',
    description: 'Collecte des déchets de jardin. Compostage et valorisation organique.',
    color: 'bg-lime-100 text-lime-700',
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <Recycle className="w-4 h-4" />
            <span className="text-sm">Nos Services</span>
          </div>
          <h2 className="text-3xl sm:text-4xl mb-4">
            Services de collecte adaptés à vos besoins
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Que vous soyez particulier, entreprise ou industrie, nous avons la solution pour gérer vos déchets de manière responsable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow border-border">
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg ${service.color} flex items-center justify-center mb-4`}>
                  <service.icon className="w-6 h-6" />
                </div>
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
