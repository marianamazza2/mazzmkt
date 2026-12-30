import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { BookCallButton } from "@/components/product/book-call-button";
import { HeroGlow } from "@/components/sections/hero-glow";
import { tiqsiVideo } from "@/data/tiqsi-video";
import { trackEvent } from "@/lib/analytics";

const { chapters, duration, desktop, mobile } = tiqsiVideo;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// Tiqsi product hero: slogan, the two actions and the product video.
// The video starts by itself, muted, and only plays while it is on screen. With reduced motion it waits
// for a click. The first time the sound is turned on, it goes back to the start.
export function TiqsiHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const heardBefore = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);

  const play = useCallback(() => {
    // Autoplay can be blocked (e.g. low power mode): the poster and the play button stay
    videoRef.current?.play().catch(() => {});
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // React does not write the muted attribute in the HTML, and autoplay needs it
    video.muted = true;
    pausedByUser.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!pausedByUser.current && !video.ended) play();
      },
      { threshold: 0.2 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [play]);

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (video.paused) play();
    else video.pause();
  }

  function seek(seconds: number) {
    const video = videoRef.current;
    if (!video) return;
    pausedByUser.current = false;
    setEnded(false);
    setTime(seconds);
    video.currentTime = seconds;
    play();
  }

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (video.muted) return;
    if (!heardBefore.current) {
      heardBefore.current = true;
      trackEvent("video_sonido_activado", { producto: "tiqsi" });
      seek(0);
    } else if (video.paused) {
      pausedByUser.current = false;
      play();
    }
  }

  const SoundIcon = muted ? VolumeX : Volume2;
  const PlayIcon = playing ? Pause : Play;
  const round =
    "flex h-11 w-11 items-center justify-center rounded-full bg-dark/80 text-light transition-colors hover:bg-dark";

  return (
    <section className="relative overflow-hidden bg-dark pt-24 pb-12 md:pt-28 md:pb-16">
      <HeroGlow intensity={0.5} />
      <div className="container relative mx-auto px-5 md:px-6">
        <div className="enter flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <h1 className="normal-case font-heading text-[clamp(36px,10.4vw,56px)] font-bold leading-[0.98] tracking-[-0.045em] text-light lg:text-[clamp(44px,4.8vw,84px)]">
            Tiqsi: tu recepcionista,
            <br />
            siempre contigo.
          </h1>
          <div className="grid grid-cols-2 gap-2 sm:flex md:gap-3 lg:shrink-0 lg:pb-2">
            <BookCallButton location="tiqsi_hero" label="Pide tu demo" solid className="max-md:text-[12px]" />
            <button
              type="button"
              onClick={toggleSound}
              className="inline-flex items-center justify-center gap-2 rounded-[40px] border border-light/30 px-3 py-[15px] font-mono text-[12px] font-semibold uppercase text-light transition-colors hover:border-light md:gap-3 md:px-8 md:text-[13px]"
              style={{ letterSpacing: "0.09em" }}
            >
              <SoundIcon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              {muted ? (
                <span>
                  <span className="max-md:sr-only">Activar </span>sonido
                </span>
              ) : (
                "Silenciar"
              )}
            </button>
          </div>
        </div>

        <div className="relative mt-6 aspect-[9/16] overflow-hidden rounded-2xl border border-light/13 bg-dark md:mt-9 md:aspect-video md:rounded-3xl">
          <video
            ref={videoRef}
            playsInline
            preload="none"
            aria-label={tiqsiVideo.title}
            className="absolute inset-0 h-full w-full cursor-pointer object-cover"
            onClick={togglePlay}
            onPlaying={() => {
              setPlaying(true);
              setStarted(true);
              setEnded(false);
            }}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onEnded={() => {
              setEnded(true);
              trackEvent("video_completado", { producto: "tiqsi" });
            }}
          >
            <source media="(max-width: 767px)" src={mobile.src} type="video/mp4" />
            <source src={desktop.src} type="video/mp4" />
          </video>

          {/* Poster as an image, so each screen gets its own and it shows before the JavaScript runs */}
          <picture
            className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${started ? "opacity-0" : ""}`}
          >
            <source media="(max-width: 767px)" srcSet={mobile.poster} />
            <img src={desktop.poster} alt="" fetchPriority="high" className="h-full w-full object-cover" />
          </picture>

          {ended ? (
            // Over the closing frame, which already shows the logo and the slogan
            <div className="absolute inset-x-0 bottom-[14%] flex flex-col items-center justify-center gap-2 px-5 sm:flex-row md:bottom-[10.5%] md:gap-3">
              <BookCallButton location="tiqsi_video_final" label="Pide tu demo" solid />
              <button
                type="button"
                onClick={() => seek(0)}
                className="inline-flex items-center justify-center gap-3 rounded-[40px] border border-light/30 bg-dark px-6 py-[15px] font-mono text-[13px] font-semibold uppercase text-light transition-colors hover:border-light md:px-8"
                style={{ letterSpacing: "0.09em" }}
              >
                <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
                Volver a ver
              </button>
            </div>
          ) : (
            <div className="absolute bottom-3 right-3 flex gap-2 md:bottom-5 md:right-5">
              <button type="button" onClick={togglePlay} className={round} aria-label={playing ? "Pausar el vídeo" : "Reproducir el vídeo"}>
                <PlayIcon className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button type="button" onClick={toggleSound} className={round} aria-label={muted ? "Activar el sonido" : "Silenciar el vídeo"}>
                <SoundIcon className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>

        {/* Chapters: they show the progress and jump to each part */}
        <ol className="hide-scrollbar -mx-5 mt-4 flex gap-4 overflow-x-auto px-5 md:mx-0 md:mt-6 md:grid md:grid-cols-3 md:gap-x-4 md:gap-y-3 md:px-0 lg:grid-cols-6">
          {chapters.map((chapter, i) => {
            const end = chapters[i + 1]?.start ?? duration;
            const active = time >= chapter.start && time < end;
            const progress = Math.min(1, Math.max(0, (time - chapter.start) / (end - chapter.start)));
            return (
              <li key={chapter.start} className="w-[150px] shrink-0 md:w-auto">
                <button
                  type="button"
                  onClick={() => seek(chapter.start)}
                  aria-current={active ? "step" : undefined}
                  className="group w-full text-left"
                >
                  <span className="block h-[2px] w-full overflow-hidden bg-light/20">
                    <span className="block h-full origin-left bg-light" style={{ transform: `scaleX(${progress})` }} />
                  </span>
                  <span className="mt-3 block font-mono text-[11px] text-light/60">{clock(chapter.start)}</span>
                  <span
                    className={`mt-1 block text-[14px] font-medium leading-[1.3] transition-colors group-hover:text-light ${active ? "text-light" : "text-light/70"}`}
                  >
                    {chapter.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
