
import { useEffect, useState } from "react";
import FlexCarousel from "../components/FlexCarousel";
import "../styles/Loader.css";
import { preloadFlexCarouselImages } from "../components/FlexCarousel";

interface LoaderProps {
  onReveal: () => void;
}

// Add the actual image paths used by FlexCarousel here.

export default function Loader({ onReveal }: LoaderProps) {
  const [showIntro, setShowIntro] = useState(true);

useEffect(() => {
  let cancelled = false;

  const introTimer = new Promise<void>(resolve => {
    window.setTimeout(resolve, 6000);
  });

  Promise.all([
    preloadFlexCarouselImages(),
    introTimer
  ]).then(() => {
    if (!cancelled) {
      setShowIntro(false);
    }
  });

  return () => {
    cancelled = true;
  };
}, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowIntro(false);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="loader-page">
      {showIntro ? (
        <div className="loader-logo-intro">
          <img
            src="/images/brina-loader.png"
            alt="BRINA"
            className="loader-logo"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      ) : (
        <FlexCarousel
          preset="liquid"
          bend={0.17}
          reach={0.24}
          dispersion={0.25}
          autoplay={true}
          interval={1}
          onReveal={onReveal}
        />
      )}
    </main>
  );
}
