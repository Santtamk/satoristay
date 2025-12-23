import { useEffect, lazy, Suspense } from "react";
import Lenis from "lenis";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import WhatsAppBtn from "@/components/ui/WhatsAppBtn";

// Lazy load below-the-fold components
const Reviews = lazy(() => import("@/components/home/Reviews"));
const RoomsGrid = lazy(() => import("@/components/rooms/RoomsGrid"));
const MeetHost = lazy(() => import("@/components/host/MeetHost"));
const FAQ = lazy(() => import("@/components/home/FAQ"));
const Amenities = lazy(() => import("@/components/home/Amenities"));
const Location = lazy(() => import("@/components/home/Location"));
const Footer = lazy(() => import("@/components/layout/Footer"));

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="font-sans antialiased text-foreground bg-background selection:bg-primary/20">
      <Navbar />
      <Hero />
      <Suspense fallback={<div className="h-screen w-full bg-background" />}>
        <Reviews />
        <RoomsGrid />
        <Amenities />
        <MeetHost />
        <FAQ />
        <Location />
        <Footer />
      </Suspense>
      <WhatsAppBtn />
    </main>
  );
}

export default App;
