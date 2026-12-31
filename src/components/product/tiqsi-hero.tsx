import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { BookCallButton } from "@/components/product/book-call-button";
import { HeroGlow } from "@/components/sections/hero-glow";
import { tiqsiVideo } from "@/data/tiqsi-video";
import { trackEvent } from "@/lib/analytics";

const { desktop, mobile } = tiqsiVideo;

// Tiqsi product hero: slogan, the two actions and the product video.
// The video starts by itself, muted, and only plays while it is on screen. With reduced motion it waits
// for a click. An iPhone in low power mode blocks every video until it is touched: there the poster stays,
// with a large play button.
// The first time the sound is turned on, it goes back to the start.
export function TiqsiHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const heardBefore = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(true);
  // The video needs a click to start: the browser blocked it, the file failed to load, or reduced motion
  const [needsClick, setNeedsClick] = useState(false);

  const play = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    // The file could not be loaded before: try again
    if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) video.load();
    video.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === "NotAllowedError") setNeedsClick(true);
    });
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // React does not write the muted attribute in the HTML, and autoplay needs it
    video.muted = true;
    video.setAttribute("muted", "");
    pausedByUser.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setNeedsClick(pausedByUser.current);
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

  // A source failed. If none is left to try, play() neither starts nor fails: show the play button to try again
  function checkSources() {
    window.setTimeout(() => {
      const video = videoRef.current;
      if (video?.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) setNeedsClick(true);
    }, 300);
  }

  function start() {
    pausedByUser.current = false;
    play();
  }

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (video.paused) play();
    else video.pause();
  }

  function restart() {
    const video = videoRef.current;
    if (!video) return;
    pausedByUser.current = false;
    setEnded(false);
    video.currentTime = 0;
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
      restart();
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
        <div className="enter flex flex-col gap-5 md:gap-8">
          <h1
            className="normal-case font-heading font-bold tracking-[-0.045em] text-light"
            style={{ fontSize: "var(--font-display)", lineHeight: "var(--lh-display)" }}
          >
            Tiqsi: tu recepcionista,
            <br />
            siempre contigo.
          </h1>
          <div className="grid grid-cols-2 gap-2 sm:flex md:gap-3">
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
              setNeedsClick(false);
              setPlaying(true);
              setStarted(true);
              setEnded(false);
            }}
            onPause={() => setPlaying(false)}
            onEnded={() => {
              setEnded(true);
              trackEvent("video_completado", { producto: "tiqsi" });
            }}
          >
            {/* Both with media: if the vertical file fails, phones must not fall back to the horizontal one. */}
            <source media="(max-width: 767px)" src={mobile.src} type="video/mp4" onError={checkSources} />
            <source
              media="(min-width: 767.02px)"
              src={desktop.src}
              type="video/mp4"
              onError={checkSources}
            />
          </video>

          {/* Poster as an image, so each screen gets its own and it shows before the JavaScript runs */}
          <picture
            className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${started ? "opacity-0" : ""}`}
          >
            <source media="(max-width: 767px)" srcSet={mobile.poster} />
            <img src={desktop.poster} alt="" fetchPriority="high" className="h-full w-full object-cover" />
          </picture>

          {needsClick && !started && (
            <button
              type="button"
              onClick={start}
              className="absolute inset-0 flex items-center justify-center"
              aria-label="Reproducir el vídeo"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-light text-dark shadow-lg md:h-24 md:w-24">
                <Play className="ml-1 h-8 w-8" strokeWidth={1.5} />
              </span>
            </button>
          )}

          {ended ? (
            // Over the closing frame, which already shows the logo and the slogan
            <div className="absolute inset-x-0 bottom-[9%] flex flex-col items-center justify-center gap-2 px-5 sm:flex-row md:bottom-[10.5%] md:gap-3">
              <BookCallButton location="tiqsi_video_final" label="Pide tu demo" solid />
              <button
                type="button"
                onClick={() => restart()}
                className="inline-flex items-center justify-center gap-3 rounded-[40px] border border-light/30 bg-dark px-6 py-[15px] font-mono text-[13px] font-semibold uppercase text-light transition-colors hover:border-light md:px-8"
                style={{ letterSpacing: "0.09em" }}
              >
                <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
                Volver a ver
              </button>
            </div>
          ) : (
            <div className="absolute bottom-3 right-3 flex gap-2 md:bottom-5 md:right-5">
              {started && (
                <button type="button" onClick={togglePlay} className={round} aria-label={playing ? "Pausar el vídeo" : "Reproducir el vídeo"}>
                  <PlayIcon className="h-4 w-4" strokeWidth={1.5} />
                </button>
              )}
              <button type="button" onClick={toggleSound} className={round} aria-label={muted ? "Activar el sonido" : "Silenciar el vídeo"}>
                <SoundIcon className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>
        <p className="mt-3 text-[13px] text-light/60 md:mt-4">{tiqsiVideo.disclaimer}</p>
      </div>
    </section>
  );
}
