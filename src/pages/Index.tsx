import { Instagram, MapPin, Users, Trophy, ChevronDown, Volume2, VolumeX, CalendarPlus, Award } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useEffect, useState, useRef } from "react";
import { ConsentGate } from "@/components/ConsentGate";
import { useCookieConsent } from "@/hooks/use-cookie-consent";


// import heroBg from "@/assets/hero-bg.jpg";
import falcoCrest from "@/assets/atletico-roverdicre-logo.png";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import teamVideo from "@/assets/team-video.mp4";
import sponsorMain from "@/assets/sponsor-main.png";
import sponsor2 from "@/assets/sponsor-2.png";
import sponsor3 from "@/assets/sponsor-boniolo.png";
import coppaUisp2026 from "@/assets/coppa-uisp-2026.jpeg";

/* ─── Forza Falco button con cuori volanti ─── */
const ForzaFalcoButton = () => {
  const [hearts, setHearts] = useState<{ id: number; x: number; delay: number; scale: number }[]>([]);
  const handleClick = () => {
    const now = Date.now();
    const burst = Array.from({ length: 8 }).map((_, i) => ({
      id: now + i,
      x: (Math.random() - 0.5) * 80,
      delay: Math.random() * 200,
      scale: 0.7 + Math.random() * 0.7,
    }));
    setHearts((prev) => [...prev, ...burst]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => !burst.find((b) => b.id === h.id)));
    }, 1800);
  };
  return (
    <button
      type="button"
      onClick={handleClick}
      className="relative inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider bg-black/30 hover:bg-primary/40 active:scale-95 transition-all px-4 py-2 rounded-full cursor-pointer"
    >
      <Trophy className="w-4 h-4" />
      Forza Falco!
      <span className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-0 h-0">
        {hearts.map((h) => (
          <span
            key={h.id}
            className="absolute text-primary animate-heart-rise"
            style={{
              left: `${h.x}px`,
              animationDelay: `${h.delay}ms`,
              fontSize: `${h.scale}rem`,
            }}
          >
            ♥
          </span>
        ))}
      </span>
    </button>
  );
};

/* ─── Wrapper statico (senza animazioni al scroll) ─── */
const Reveal = ({ children, className = "", animation: _animation, delay: _delay }: {
  children: React.ReactNode;
  className?: string;
  animation?: string;
  delay?: string;
}) => (
  <div className={className}>{children}</div>
);

/* ─── Hero ─── */
const HeroSection = () =>
<section className="relative min-h-[60vh] lg:min-h-[50vh] flex items-center justify-center overflow-hidden bg-background">
    <div
      className="relative z-10 text-center px-8 py-10 rounded-3xl overflow-hidden bg-cover bg-center"
      // style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="absolute inset-0 bg-background/70" />
      <div className="relative">
        <img alt="Il Falco Futsal Rovigo Logo" width="270" height="323" fetchPriority="high" decoding="async" className="w-28 h-28 sm:w-40 sm:h-40 mx-auto mb-3 drop-shadow-2xl object-contain animate-hero-logo-drop" src={falcoCrest} />
        <h1 className="text-5xl sm:text-7xl font-bold text-gradient-pink leading-tight animate-spread-wings" style={{ animationDelay: "0.4s", animationFillMode: "both" }}>
          IL FALCO
          <span className="block text-2xl sm:text-3xl font-bold text-foreground/80 tracking-widest mt-1 animate-fade-in-up" style={{ fontFamily: "'Bebas Neue', sans-serif", animationDelay: "0.7s", animationFillMode: "both" }}>FUTSAL ROVIGO</span>
        </h1>
        <a href="https://www.instagram.com/falcofutsalrovigo/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-5 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity glow-pink animate-swoop-in" style={{ animationDelay: "1s", animationFillMode: "both" }}>
          <Instagram className="w-5 h-5" />
          Seguici su Instagram
        </a>
      </div>
    </div>
  </section>;


/* ─── Gallery Carousel + About side by side on desktop ─── */
type MediaItem = {
  type: "image" | "video";
  src: string;
  alt: string;
};

const teamMedia: MediaItem[] = [
{ type: "video", src: teamVideo, alt: "Video squadra" },
{ type: "image", src: team1, alt: "La squadra in campo" },
{ type: "image", src: team2, alt: "Foto di squadra trasferta" },
{ type: "image", src: team3, alt: "Foto di squadra casa" }];


const GalleryAboutSection = () => {
  const autoplayPlugin = useRef(Autoplay({ delay: 3500, stopOnInteraction: false }));
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [autoplayPlugin.current]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {emblaApi.off("select", onSelect);};
  }, [emblaApi, onSelect]);

  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === selectedIndex) {
        video.currentTime = 0;
        video.play();
        autoplayPlugin.current.stop();
      } else {
        video.pause();
      }
    });
    if (teamMedia[selectedIndex]?.type !== "video") {
      autoplayPlugin.current.play();
    }
  }, [selectedIndex]);

  return (
    <section id="gallery" className="py-10 px-4">
      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-8 items-center">
        {/* Carousel — swoops in from left like a wing */}
        <Reveal animation="animate-wing-left" className="w-full lg:w-1/2 max-w-sm mx-auto lg:mx-0 relative">
          <div className="overflow-hidden rounded-2xl border border-border" ref={emblaRef}>
            <div className="flex">
              {teamMedia.map((item, i) =>
              <div key={i} className="min-w-0 shrink-0 grow-0 basis-full relative">
                  {item.type === "video" ?
                <video
                  ref={(el) => {videoRefs.current[i] = el;}}
                  src={item.src}
                  className="w-full aspect-[3/4] object-cover"
                  muted={isMuted}
                  playsInline
                  onEnded={() => emblaApi?.scrollNext()} /> :
                <img src={item.src} alt={item.alt} className="w-full aspect-[3/4] object-cover" />
                }
                </div>
              )}
            </div>
          </div>
          {teamMedia.some((m) => m.type === "video") &&
          <button
            onClick={() => {
              setIsMuted((prev) => !prev);
              videoRefs.current.forEach((v) => {if (v) v.muted = !isMuted;});
            }}
            className="absolute top-3 right-3 z-10 p-2 rounded-full bg-background/70 border border-border text-foreground hover:bg-background transition-colors"
            aria-label={isMuted ? "Attiva audio" : "Disattiva audio"}>
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          }
          <div className="flex justify-center gap-2 mt-3">
            {teamMedia.map((_, i) =>
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === selectedIndex ? "bg-primary scale-125" : "bg-muted-foreground/30"}`}
              aria-label={`Vai al media ${i + 1}`} />
            )}
          </div>
        </Reveal>

        {/* About — swoops in from right */}
        <Reveal animation="animate-wing-right" delay="150ms" className="w-full lg:w-1/2 text-center lg:text-left">
          <img alt="Il Falco Logo" className="w-20 h-20 mx-auto lg:mx-0 mb-4 object-contain animate-feather-float" src={falcoCrest} />
          <h2 className="text-3xl sm:text-4xl text-gradient-pink mb-4">LA SQUADRA</h2>
          <p className="text-foreground/80 leading-relaxed text-sm">
            <strong className="text-primary">Il Falco</strong> è più di una squadra di calcetto a 5, è una famiglia unita dalla passione per il futsal. Ci alleniamo e giochiamo con determinazione, portando in campo lo spirito del falco: velocità, precisione e coraggio.
          </p>

          {/* Bacheca trofei compatta */}
          <div className="mt-5 rounded-xl border border-border bg-card/60 p-3">
            <div className="flex items-center gap-2 mb-2 justify-center lg:justify-start">
              <Trophy className="w-3.5 h-3.5 text-primary" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-foreground/70">Bacheca Trofei</span>
            </div>
            <ul className="space-y-1.5">
              {trofei.map((t) => (
                <li key={t.name} className={`flex items-center gap-2 text-xs ${t.highlight ? "text-primary font-semibold" : "text-foreground/75"}`}>
                  <Award className={`w-3.5 h-3.5 shrink-0 ${t.highlight ? "text-primary" : "text-primary/50"}`} />
                  <span className="flex-1 truncate" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>{t.name}</span>
                  <span className="text-[10px] tabular-nums opacity-80">{t.season}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-8">
            {[
            { icon: Users, label: "CALCIO A 5", sub: "Futsal" },
            { icon: Trophy, label: "ROVIGO", sub: "Veneto" },
            { icon: MapPin, label: "PALESTRA", sub: "S. Martino di Venezze" }].
            map(({ icon: Icon, label, sub }, idx) =>
            <Reveal key={label} animation="animate-talon-strike" delay={`${300 + idx * 120}ms`} className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-card border border-border hover:border-primary/50 hover:glow-pink transition-all duration-300">
                <Icon className="w-6 h-6 text-primary" />
                <span className="text-base font-bold text-foreground" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>{label}</span>
                <span className="text-[11px] text-muted-foreground">{sub}</span>
              </Reveal>
            )}
          </div>
        </Reveal>
      </div>
    </section>);
};

/* ─── Champions Banner — Coppa UISP Rovigo 2025/2026 ─── */
const ChampionsBanner = () => (
  <Reveal animation="animate-spread-wings">
    <div className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-accent text-primary-foreground rounded-2xl border border-primary/40 shadow-2xl mx-4 max-w-5xl lg:mx-auto my-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
      <div className="relative z-10 grid md:grid-cols-2 gap-0">
        <div className="p-6 sm:p-8 flex flex-col justify-center text-center md:text-left">
          <h2 className="text-3xl sm:text-5xl font-bold leading-tight mb-2" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.04em" }}>
            CAMPIONI<br/>COPPA UISP ROVIGO!
          </h2>
          <p className="text-sm sm:text-base opacity-95 font-semibold mb-1">
            Il Falco Futsal Rovigo alza la coppa
          </p>
          <p className="text-xs sm:text-sm opacity-80">
            Grazie a tutti i tifosi che ci hanno sostenuto. Forza Falco! 🏆
          </p>
        </div>
        <div className="relative h-64 sm:h-80 md:h-auto md:min-h-[320px]">
          <img
            src={coppaUisp2026}
            alt="Il Falco Futsal Rovigo Campione Coppa UISP Rovigo 2025/2026"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-black/40 via-transparent to-transparent" />
        </div>
      </div>
    </div>
  </Reveal>
);


/* ─── Bacheca Trofei ─── */
const trofei = [
  { name: "Coppa UISP Rovigo", season: "2025 / 2026", highlight: true },
  { name: "Coppa Silver", season: "2023 / 2024", highlight: false },
];

const TrophyCase = () => (
  <section className="py-12 px-4">
    <div className="max-w-4xl mx-auto">
      <Reveal animation="animate-swoop-in">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl text-gradient-pink">BACHECA TROFEI</h2>
          <p className="text-foreground/60 text-sm mt-1" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.15em" }}>
            I NOSTRI TITOLI
          </p>
        </div>
      </Reveal>
      <div className="grid sm:grid-cols-2 gap-4">
        {trofei.map((t, i) => (
          <Reveal key={t.name} animation={i % 2 === 0 ? "animate-wing-left" : "animate-wing-right"} delay={`${i * 100}ms`}>
            <div className={`relative overflow-hidden rounded-2xl border p-6 flex items-center gap-4 transition-all hover:scale-[1.02] ${
              t.highlight
                ? "bg-gradient-to-br from-primary/20 to-accent/10 border-primary glow-pink"
                : "bg-card border-border"
            }`}>
              <div className={`flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center ${
                t.highlight ? "bg-primary/30" : "bg-primary/10"
              }`}>
                <Trophy className={`w-8 h-8 ${t.highlight ? "text-primary animate-feather-float" : "text-primary/70"}`} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl text-foreground" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}>
                  {t.name}
                </h3>
                <p className="text-sm font-semibold text-primary">{t.season}</p>
              </div>
              {t.highlight && (
                <Award className="absolute top-3 right-3 w-5 h-5 text-primary/60" />
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);


/* ─── Sponsors — row with main sponsor centered ─── */
const SponsorsSection = () =>
<section className="py-10 px-4 bg-card/50">
    <div className="max-w-3xl mx-auto">
      <Reveal animation="animate-swoop-in">
        <h2 className="text-3xl sm:text-4xl text-gradient-pink text-center mb-8">SPONSOR</h2>
      </Reveal>
      <div className="flex items-center justify-center gap-2 sm:gap-4">
        <Reveal animation="animate-wing-left" className="flex-shrink-0">
          <a href="https://www.nazzathebarber.it/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-28 h-22 sm:w-36 sm:h-28 rounded-xl bg-card border border-border hover:scale-[1.05] hover:border-primary/40 transition-all duration-300">
            <img src={sponsor2} alt="Nazza The Barber" className="h-full w-full object-contain p-2" />
          </a>
        </Reveal>

        <Reveal animation="animate-talon-strike" delay="100ms" className="flex-shrink-0">
          <a href="https://biscaropoggio.it/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-40 h-30 sm:w-52 sm:h-36 rounded-2xl bg-foreground/95 border-2 border-primary glow-pink hover:scale-[1.05] transition-all duration-300">
            <img src={sponsorMain} alt="Clinica Odontoiatrica Biscaro Poggio" className="h-full w-full object-contain p-3" />
          </a>
        </Reveal>

        <Reveal animation="animate-wing-right" className="flex-shrink-0">
          <a className="flex items-center justify-center w-28 h-22 sm:w-36 sm:h-28 rounded-xl bg-card border border-border transition-all duration-300">
            <img src={sponsor3} alt="Sponsor Boniolo" className="h-full w-full object-contain p-2" />
          </a>
        </Reveal>
      </div>
    </div>
  </section>;


/* ─── Calendario Partite ─── */
const matches = [
  { date: "04/03", home: "BC SERRAMENTI", away: "IL FALCO", time: "21:00", location: "LUSIA", isHome: false, result: "4-6", falcoWon: true },
  { date: "09/03", home: "GS ARIANO", away: "IL FALCO", time: "22:00", location: "ARIANO", isHome: false, result: "5-5", falcoWon: false },
  { date: "16/03", home: "IL FALCO", away: "SCARSENAL", time: "21:30", location: "TASSINA", isHome: true, result: "4-7", falcoWon: false },
  { date: "23/03", home: "IL FALCO", away: "POLESINE MASSETTI", time: "21:30", location: "TASSINA", isHome: true, result: "6-7", falcoWon: false },
  { date: "02/04", home: "MURAZZE", away: "IL FALCO", time: "21:15", location: "PORTO VIRO", isHome: false, result: "7-2", falcoWon: false },
  { date: "13/04", home: "UNION RIVER", away: "IL FALCO", time: "21:00", location: "GAVELLO", isHome: false, result: "2-8", falcoWon: true },
  { date: "20/04", home: "IL FALCO", away: "ATL. CONTARINA", time: "21:30", location: "TASSINA", isHome: true, result: "4-2", falcoWon: true }];

const coppaMatches = [
{ date: "10/04", home: "ATL. CONTARINA", away: "FALCO C5", time: "21:00", location: "PORTO TOLLE", isHome: false, result: "8-6", falcoWon: false },
{ date: "27/04", home: "FALCO C5", away: "ATL. CONTARINA", time: "21:30", location: "TASSINA", isHome: true, result: "5-2", falcoWon: true }];

const finaleMatches = [
{ date: "18/05", home: "FALCO C5", away: "ACRAS MURAZZE", time: "21:30", location: "SM VENEZZE", isHome: true, result: "7-4", falcoWon: true }];

const matches2627 = [
  { date: "02/11", home: "ATLETICO ROVERDICRÈ", away: "NUOVO LOREO 23", time: "21:00", location: "SM VENEZZE", isHome: true, result: "RINVIATA", falcoWon: false, postponed: true },
  { date: "09/11", home: "GS ARIANO CAFÉ BISTROT", away: "ATLETICO ROVERDICRÈ", time: "21:30", location: "ARIANO", isHome: false, result: "", falcoWon: false },
  { date: "16/11", home: "ATLETICO ROVERDICRÈ", away: "ARQUÀ POLESINE", time: "21:00", location: "SM VENEZZE", isHome: true, result: "", falcoWon: false },
  { date: "23/11", home: "MEOLO C5", away: "ATLETICO ROVERDICRÈ", time: "21:50", location: "LUSIA", isHome: false, result: "", falcoWon: false },
  { date: "30/11", home: "ATLETICO ROVERDICRÈ", away: "ROVIGO CALCIO 5", time: "21:00", location: "SM VENEZZE", isHome: true, result: "", falcoWon: false },
  { date: "07/12", home: "ATLETICO ROVERDICRÈ", away: "BEDENDO PREFABBRICATI", time: "21:00", location: "SM VENEZZE", isHome: true, result: "", falcoWon: false },
  { date: "14/12", home: "ATLETICO ROVERDICRÈ", away: "ATL. CONTARINA", time: "21:00", location: "SM VENEZZE", isHome: true, result: "", falcoWon: false },
  { date: "13/01", home: "CASA PER CASA GRUPPO", away: "ATLETICO ROVERDICRÈ", time: "21:00", location: "LUSIA", isHome: false, result: "", falcoWon: false },
  { date: "18/01", home: "ATLETICO ROVERDICRÈ", away: "UNION CGS CORBOLA", time: "21:00", location: "SM VENEZZE", isHome: true, result: "", falcoWon: false },
  { date: "25/01", home: "ATLETICO ROVERDICRÈ", away: "PSM C5", time: "21:00", location: "SM VENEZZE", isHome: true, result: "", falcoWon: false },
  { date: "08/02", home: "BC SERRAMENTI", away: "ATLETICO ROVERDICRÈ", time: "21:00", location: "LUSIA", isHome: false, result: "", falcoWon: false }];

const classifica = [
{ pos: 1, team: "POLESINE MASSETTI", pts: 18, g: 7, v: 6, n: 0, p: 1, gf: 44, gs: 19, isFalco: false },
{ pos: 2, team: "G.S. ARIANO", pts: 16, g: 7, v: 5, n: 1, p: 1, gf: 37, gs: 29, isFalco: false },
{ pos: 3, team: "ACRAS MURAZZE", pts: 15, g: 7, v: 5, n: 0, p: 2, gf: 32, gs: 22, isFalco: false },
{ pos: 4, team: "BC SERRAMENTI", pts: 12, g: 7, v: 4, n: 0, p: 3, gf: 37, gs: 29, isFalco: false },
{ pos: 5, team: "FALCO C5", pts: 10, g: 7, v: 3, n: 1, p: 3, gf: 35, gs: 34, isFalco: true },
{ pos: 6, team: "SCARSENAL FC", pts: 9, g: 7, v: 3, n: 0, p: 4, gf: 29, gs: 44, isFalco: false },
{ pos: 7, team: "ATL. CONTARINA", pts: 3, g: 7, v: 1, n: 0, p: 6, gf: 34, gs: 46, isFalco: false },
{ pos: 8, team: "UNION RIVER C5", pts: 0, g: 7, v: 0, n: 0, p: 7, gf: 15, gs: 40, isFalco: false }];

type MatchTableProps = {
  title: string;
  subtitle: string;
  matchList: typeof matches;
};

const MatchTable = ({ title, subtitle, matchList }: MatchTableProps) =>
  <Reveal animation="animate-spread-wings">
    <div className="text-center mb-6">
      <h2 className="text-3xl sm:text-4xl text-gradient-pink">{title}</h2>
      <p className="text-foreground/60 text-sm mt-1" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.15em" }}>{subtitle}</p>
    </div>
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      <div className="grid grid-cols-[50px_1fr_40px_60px_64px] sm:grid-cols-[60px_1fr_50px_80px_90px] bg-primary/15 px-3 py-2.5 text-[10px] sm:text-xs uppercase tracking-wider text-muted-foreground font-semibold">
        <span>Data</span>
        <span>Partita</span>
        <span className="text-center">Ora</span>
        <span className="text-center">Risultato</span>
        <span className="text-right">Luogo</span>
      </div>
      {matchList.map((m, i) =>
        <div
          key={i}
          className={`grid grid-cols-[50px_1fr_40px_60px_64px] sm:grid-cols-[60px_1fr_50px_80px_90px] px-3 py-3 items-center text-xs sm:text-sm border-t border-border/50 ${i % 2 === 0 ? "bg-card" : "bg-background/50"}`}>
          <span className="text-foreground/70 font-semibold text-[11px] sm:text-sm">{m.date}</span>
          <span className="flex items-center gap-1 flex-wrap">
            <span className={m.isHome ? "text-primary font-bold" : "text-foreground/80"}>{m.home}</span>
            <span className="text-muted-foreground text-[10px] font-bold">VS</span>
            <span className={!m.isHome ? "text-primary font-bold" : "text-foreground/80"}>{m.away}</span>
          </span>
          <span className="text-center text-foreground/70 font-medium">{m.time}</span>
          <span className="text-center">
            {m.result ? (
              <span className={`inline-block font-bold text-[11px] sm:text-sm px-1.5 py-0.5 rounded ${m.postponed ? "bg-muted text-muted-foreground text-[9px] sm:text-xs" : m.falcoWon ? "bg-green-500/20 text-green-500" : "bg-destructive/20 text-destructive"}`}>
                {m.result}
              </span>
            ) : (
              <span className="text-foreground/40">—</span>
            )}
          </span>
          <span className={`text-right text-[11px] sm:text-sm font-medium ${m.isHome ? "text-primary" : "text-foreground/60"}`}>{m.location}</span>
        </div>
      )}
    </div>
  </Reveal>;

const SeasonArchive2526 = () => (
  <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
    <div className="flex-1 space-y-10">
      <MatchTable title="CALENDARIO" subtitle="CAMPIONATO GOLD" matchList={matches} />
      <MatchTable title="SEMIFINALI COPPA UISP" subtitle="ANDATA E RITORNO" matchList={coppaMatches} />
      <MatchTable title="FINALE COPPA UISP" subtitle="GARA SECCA — VITTORIA!" matchList={finaleMatches} />
    </div>

    <Reveal animation="animate-wing-right" delay="200ms" className="w-full lg:w-80 shrink-0">
      <div className="text-center mb-6">
        <h2 className="text-3xl sm:text-4xl text-gradient-pink">CLASSIFICA</h2>
        <p className="text-foreground/60 text-sm mt-1" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.15em" }}>CAMPIONATO GOLD</p>
      </div>
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="grid grid-cols-[28px_1fr_32px_24px_24px] bg-primary/15 px-3 py-2.5 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
          <span>#</span>
          <span>Squadra</span>
          <span className="text-center">PT</span>
          <span className="text-center">GF</span>
          <span className="text-center">GS</span>
        </div>
        {classifica.map((t, i) =>
          <div
            key={i}
            className={`grid grid-cols-[28px_1fr_32px_24px_24px] px-3 py-2.5 items-center text-xs border-t border-border/50 ${i % 2 === 0 ? "bg-card" : "bg-background/50"}`}>
            <span className="text-foreground/50 font-semibold">{t.pos}</span>
            <span className={`font-medium truncate ${t.isFalco ? "text-primary font-bold" : "text-foreground/80"}`}>{t.team}</span>
            <span className="text-center font-bold text-foreground">{t.pts}</span>
            <span className="text-center text-foreground/60">{t.gf}</span>
            <span className="text-center text-foreground/60">{t.gs}</span>
          </div>
        )}
      </div>
      <a href="https://www.tuttocampo.it/Veneto/AmatoriUISP/GironeBCalcioa5GoldenRovigo/Classifica" target="_blank" rel="noopener noreferrer" className="block text-center mt-3 text-primary text-xs font-medium hover:underline">
        Classifica completa su Tuttocampo →
      </a>
    </Reveal>
  </div>
);

const Season2627 = () =>
  <div className="max-w-6xl mx-auto space-y-10">
    <MatchTable title="CALENDARIO" subtitle="STAGIONE 2026/2027" matchList={matches2627} />
  </div>;

const CalendarSection = () => {
  const [season, setSeason] = useState<"2526" | "2627">("2627");
  return (
    <section className="py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <Reveal animation="animate-swoop-in" className="flex justify-center mb-8">
          <div className="inline-flex p-1 rounded-full bg-card border border-border">
            <button
              onClick={() => setSeason("2627")}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all ${
                season === "2627" ? "bg-primary text-primary-foreground glow-pink" : "text-foreground/60 hover:text-foreground"
              }`}
            >
              Stagione 2026/27
            </button>
            <button
              onClick={() => setSeason("2526")}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all ${
                season === "2526" ? "bg-primary text-primary-foreground glow-pink" : "text-foreground/60 hover:text-foreground"
              }`}
            >
              Stagione 2025/26
            </button>
          </div>
        </Reveal>
        {season === "2627" ? <Season2627 /> : <SeasonArchive2526 />}
      </div>
    </section>
  );
};


/* ─── Instagram ─── */
const InstagramSection = () =>
<section className="py-12 px-4 bg-card/50">
    <Reveal animation="animate-swoop-in" className="max-w-lg mx-auto text-center">
      <h2 className="text-3xl sm:text-4xl text-gradient-pink mb-6">INSTAGRAM</h2>
      <div className="rounded-xl overflow-hidden border border-border bg-card">
        <ConsentGate
          serviceName="Instagram"
          description="Cliccando su «Carica contenuto» il feed verrà caricato da Instagram (Meta), che potrà ricevere alcuni dati di navigazione (es. indirizzo IP) e impostare cookie."
          minHeight="480px"
        >
          <iframe
            src="https://www.instagram.com/falcofutsalrovigo/embed"
            className="w-full"
            style={{ minHeight: "480px", border: "none" }}
            title="Falco Futsal Rovigo Instagram"
            loading="lazy"
            allowTransparency />
        </ConsentGate>
      </div>
      <a href="https://www.instagram.com/falcofutsalrovigo/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-5 text-primary text-sm font-medium hover:underline">
        <Instagram className="w-4 h-4" />
        Vedi tutti i post
      </a>
    </Reveal>
  </section>;


/* ─── Map ─── */
const MapSection = () =>
<section id="map" className="py-12 px-4">
    <Reveal animation="animate-talon-strike" className="max-w-lg mx-auto text-center">
      <h2 className="text-3xl sm:text-4xl text-gradient-pink mb-3">DOVE GIOCHIAMO</h2>
      <p className="text-muted-foreground text-xs mb-6">Piazzale Sandro Pertini, 1 - 45030 San Martino di Venezze (RO)</p>
      <div className="rounded-xl overflow-hidden border border-border glow-pink">
        <ConsentGate
          serviceName="OpenStreetMap"
          description="Cliccando su «Carica contenuto» la mappa verrà caricata da OpenStreetMap, che riceverà alcuni dati di navigazione (es. indirizzo IP)."
          minHeight="350px"
        >
          <iframe
            width="425"
            height="350"
            src="https://www.openstreetmap.org/export/embed.html?bbox=11.866342%2C45.128345%2C11.870342%2C45.130345&layer=mapnik&marker=45.129345%2C11.868342"
            style={{ border: "1px solid black", width: "100%", height: "350px" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mappa della palestra in Piazzale Sandro Pertini 1, San Martino di Venezze" />
        </ConsentGate>
      </div>
      <a target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-5 text-primary text-sm font-medium hover:underline" href="https://maps.app.goo.gl/Lx4vMGD3YUVKjatS8">
        <MapPin className="w-4 h-4" />
        Visualizza mappa ingrandita
      </a>
    </Reveal>
  </section>;


/* ─── Footer ─── */
const Footer = () => {
  const { openPreferences } = useCookieConsent();

  return (
    <footer className="py-6 px-4 border-t border-border text-center">
      <div className="flex items-center justify-center gap-2 mb-2">
        <img src={falcoCrest} alt="" className="w-7 h-7 object-contain animate-feather-float" />
        <span className="text-base text-gradient-pink" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>IL FALCO FUTSAL ROVIGO</span>
      </div>
      <p className="text-muted-foreground text-[11px]">© {new Date().getFullYear()} Il Falco Futsal Rovigo. Tutti i diritti riservati.</p>
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 mt-3 text-[11px] text-muted-foreground">
        <a
          href="https://www.iubenda.com/privacy-policy/27942929"
          className="iubenda-black iubenda-noiframe iubenda-embed hover:text-primary transition-colors underline underline-offset-2"
          title="Privacy Policy"
        >
          Privacy Policy
        </a>
        <a
          href="https://www.iubenda.com/privacy-policy/27942929/cookie-policy"
          className="iubenda-black iubenda-noiframe iubenda-embed hover:text-primary transition-colors underline underline-offset-2"
          title="Cookie Policy"
        >
          Cookie Policy
        </a>
        <button
          type="button"
          onClick={openPreferences}
          className="iubenda-cs-preferences-link hover:text-primary transition-colors underline underline-offset-2 cursor-pointer"
        >
          Preferenze Cookie
        </button>
      </div>
      <a href="https://www.instagram.com/falcofutsalrovigo/" target="_blank" rel="noopener noreferrer" aria-label="Seguici su Instagram" className="inline-block mt-3 text-primary hover:opacity-80 transition-opacity">
        <Instagram className="w-5 h-5" />
      </a>
    </footer>
  );
};


/* ─── Page ─── */
const Index = () =>
<div className="min-h-screen bg-background">
    <main>
      <HeroSection />
      <ChampionsBanner />

      
      <GalleryAboutSection />
      <SponsorsSection />
      <CalendarSection />
      <InstagramSection />
      <MapSection />
    </main>
    <Footer />
  </div>;


export default Index;
