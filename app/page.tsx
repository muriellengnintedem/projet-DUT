import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Pricing } from './components/Pricing';
import { Footer } from './components/Footer';
import Layout from './client/layout';

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Layout>
        <Header />
        <Hero />
        <Services />
        <Pricing />
        <Footer />
      </Layout>
    </div>
  );
}0