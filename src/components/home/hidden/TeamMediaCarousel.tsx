import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Volume2, VolumeX } from "lucide-react";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import teamVideo from "@/assets/team-video.mp4";
import { cn } from "@/lib/utils";

type MediaItem = { type: "image" | "video"; src: string; alt: string };

const TEAM_MEDIA: MediaItem[] = [
  { type: "video", src: teamVideo, alt: "Video della squadra" },
  { type: "image", src: team1, alt: "La squadra in campo" },
  { type: "image", src: team2, alt: "Foto di squadra in trasferta" },
  { type: "image", src: team3, alt: "Foto di squadra in casa" },
];

/**
 * Carosello con il video e le foto della squadra (il vecchio "gallery" della homepage).
 * Nascosto: si attiva da HIDDEN_SECTIONS.teamCarousel e prende il posto del muro di foto.
 */
export const TeamMediaCarousel = () => {
  const autoplay = useRef(Autoplay({ delay: 3500, stopOnInteraction: false }));
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [autoplay.current]);
  const [selected, setSelected] = useState(0);
  const [muted, setMuted] = useState(true);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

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

  useEffect(() => {
    videos.current.forEach((video, i) => {
      if (!video) return;
      if (i === selected) {
        video.currentTime = 0;
        video.play()?.catch(() => {});
        autoplay.current.stop();
      } else {
        video.pause();
      }
    });
    if (TEAM_MEDIA[selected]?.type !== "video") autoplay.current.play();
  }, [selected]);

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-[14px]" ref={emblaRef}>
        <div className="flex">
          {TEAM_MEDIA.map((item, i) => (
            <div key={item.src} className="min-w-0 shrink-0 grow-0 basis-full">
              {item.type === "video" ? (
                <video
                  ref={(el) => {
                    videos.current[i] = el;
                  }}
                  src={item.src}
                  aria-label={item.alt}
                  className="aspect-[3/4] w-full object-cover md:aspect-[4/3]"
                  muted={muted}
                  playsInline
                  onEnded={() => emblaApi?.scrollNext()}
                />
              ) : (
                <img src={item.src} alt={item.alt} loading="lazy" className="aspect-[3/4] w-full object-cover md:aspect-[4/3]" />
              )}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => {
          const next = !muted;
          setMuted(next);
          videos.current.forEach((v) => {
            if (v) v.muted = next;
          });
        }}
        aria-label={muted ? "Attiva audio" : "Disattiva audio"}
        className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-[10px] bg-falco-page/80 text-falco-text transition-colors duration-150 ease-falco hover:bg-falco-page"
      >
        {muted ? <VolumeX aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} /> : <Volume2 aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />}
      </button>
      <div className="mt-3 flex justify-center gap-2">
        {TEAM_MEDIA.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => emblaApi?.scrollTo(i)}
            aria-label={`Vai al media ${i + 1}`}
            className={cn(
              "h-2.5 w-2.5 rounded-full transition-colors duration-150 ease-falco",
              i === selected ? "bg-falco-pink" : "bg-falco-loss",
            )}
          />
        ))}
      </div>
    </div>
  );
};
