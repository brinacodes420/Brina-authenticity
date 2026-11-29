import FlexCarousel from "../components/FlexCarousel";
import "../styles/Loader.css";

export default function Loader() {
  return (
    <main className="loader-page">
      <FlexCarousel
        preset="liquid"
        bend={0.16}
        reach={0.24}
        dispersion={0.25}
        />
    </main>
  );
}