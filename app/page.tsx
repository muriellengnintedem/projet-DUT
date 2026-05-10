import { Toaster } from '../app/components/ui/sonner';
import { Header } from '../app/components/Header';
import { Hero } from '../app/components/Hero';
import { Services } from '../app/components/Services';
import { Pricing } from '../app/components/Pricing';
import { CollectionForm } from '../app/components/CollectionForm';
import { Dashboard } from '../app/components/Dashboard';
import { Footer } from '../app/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <CollectionForm />
        <Dashboard />
      </main>
      <Footer />
      <Toaster position="top-right" />
    </div>
  );
}