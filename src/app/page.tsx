import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import WhoItsFor from "@/components/landing/WhoItsFor";
import HowItWorks from "@/components/landing/HowItWorks";
import InstallPWA from "@/components/landing/InstallPWA";
import Footer from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white max-w-7xl mx-auto overflow-hidden pb-20">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <Hero />
      </section>

      {/* Features Section */}
      <section id="features" className="py-10">
        <Features />
      </section>

      {/* Who Its For */}
      <section className="py-10">
        <WhoItsFor />
      </section>

      {/* How It Works */}
      <section className="py-10">
        <HowItWorks />
      </section>

      {/* CTA Section */}
      <section className="py-10 bg-indigo-600">
        <InstallPWA />
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <Footer />
      </footer>
    </div>
  );
}
