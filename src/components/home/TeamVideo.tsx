import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import teamVideo from "@/assets/team-video-web.mp4";
import poster from "@/assets/team-video-poster.jpg";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Il video della squadra (senza audio), in loop accanto al carosello.
 * Si scarica e parte solo quando arriva vicino allo schermo; con "riduci movimento" resta fermo.
 */
export const TeamVideo = () => {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const wantsPlay = useRef(playing);

  useEffect(() => {
    const video = ref.current;
    if (!video || !wantsPlay.current) return;
    const start = () => {
      if (wantsPlay.current) video.play()?.catch(() => setPlaying(false));
    };
    if (typeof window.IntersectionObserver !== "function") {
      start();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          start();
          io.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (playing) {
      video.pause();
    } else {
      video.play()?.catch(() => {});
    }
    wantsPlay.current = !playing;
    setPlaying(!playing);
  };

  return (
    <div className="relative overflow-hidden rounded-xl bg-falco-card md:rounded-[14px]">
      <video
        ref={ref}
        src={teamVideo}
        poster={poster}
        aria-label="Video della squadra in campo"
        muted
        loop
        playsInline
        preload="none"
        className="block aspect-[4/5] w-full object-cover md:aspect-[9/16]"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Metti in pausa il video" : "Riproduci il video"}
        className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-[10px] bg-falco-page/80 text-falco-text transition-colors duration-150 ease-falco hover:bg-falco-page"
      >
        {playing ? (
          <Pause aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
        ) : (
          <Play aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
        )}
      </button>
    </div>
  );
};
