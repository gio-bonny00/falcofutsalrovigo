import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Pause, Play } from "lucide-react";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const PHOTOS = [
  { src: team1, alt: "La squadra in posa in palestra, maglie rosa e una nera" },
  { src: team3, alt: "Foto di squadra in casa davanti al canestro" },
  { src: team2, alt: "Foto di squadra in trasferta su un campo verde" },
];

const overlayBtn =
  "flex h-11 w-11 items-center justify-center rounded-[10px] bg-falco-page/80 text-falco-text transition-colors duration-150 ease-falco hover:bg-falco-page";

/** Le foto della squadra in un carosello che scorre da solo (con pausa). */
export const TeamPhotoCarousel = () => {
  const [reduce] = useState(prefersReducedMotion);
  const autoplay = useRef(Autoplay({ delay: 4000, playOnInit: !reduce, stopOnInteraction: false }));
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [autoplay.current]);
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(!reduce);

  const onSelect = useCallback(() => {
    if (emblaApi) setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const toggle = () => {
    if (emblaApi) {
      if (playing) autoplay.current.stop();
      else autoplay.current.play();
    }
    setPlaying(!playing);
  };

  return (
    <div
      role="region"
      aria-roledescription="carosello"
      aria-label="Foto della squadra"
      className="relative overflow-hidden rounded-xl md:rounded-[14px]"
    >
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {PHOTOS.map((p, i) => (
            <div
              key={p.src}
              role="group"
              aria-roledescription="foto"
              aria-label={`${i + 1} di ${PHOTOS.length}`}
              className="min-w-0 shrink-0 grow-0 basis-full"
            >
              <img src={p.src} alt={p.alt} loading="lazy" className="block aspect-[3/4] w-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Metti in pausa le foto" : "Fai scorrere le foto"}
        className={cn(overlayBtn, "absolute right-3 top-3")}
      >
        {playing ? (
          <Pause aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
        ) : (
          <Play aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
        )}
      </button>

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1 rounded-full bg-falco-page/80 px-2 py-1">
        {PHOTOS.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => emblaApi?.scrollTo(i)}
            aria-label={`Vai alla foto ${i + 1}`}
            aria-current={i === selected ? "true" : undefined}
            className="flex h-6 w-6 items-center justify-center"
          >
            <span
              className={cn(
                "block h-2 w-2 rounded-full transition-colors duration-150 ease-falco",
                i === selected ? "bg-falco-pink" : "bg-falco-muted",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
};
