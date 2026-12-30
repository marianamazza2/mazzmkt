import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { useLenis } from "@/components/effects/smooth-scroll";

interface TransitionContextType {
  isTransitioning: boolean;
  navigateWithTransition: (to: string, params?: Record<string, string>, hash?: string, search?: Record<string, string>) => void;
  phase: "idle" | "covering" | "covered" | "revealing";
  onCoverComplete: () => void;
  onRevealComplete: () => void;
}

const TransitionContext = createContext<TransitionContextType>({
  isTransitioning: false,
  navigateWithTransition: () => {},
  phase: "idle",
  onCoverComplete: () => {},
  onRevealComplete: () => {},
});

export function useTransition() {
  return useContext(TransitionContext);
}

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<"idle" | "covering" | "covered" | "revealing">("idle");
  const router = useRouter();
  const lenis = useLenis();
  const pendingNav = useRef<{ to: string; params?: Record<string, string>; hash?: string; search?: Record<string, string> } | null>(null);

  const navigateWithTransition = useCallback(
    (to: string, params?: Record<string, string>, hash?: string, search?: Record<string, string>) => {
      if (phase !== "idle") return;
      pendingNav.current = { to, params, hash, search };
      lenis?.stop();
      setPhase("covering");
    },
    [phase, lenis]
  );

  const onCoverComplete = useCallback(() => {
    if (!pendingNav.current) return;
    const { to, params, hash, search } = pendingNav.current;

    // Navigate under the curtain
    const navigation = router.navigate({ to, params: params as any, hash, search });

    // Scroll to top instantly while covered (force: Lenis is stopped and would ignore it)
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true, force: true });

    // With an anchor: once the new page has rendered, jump to it (still under the curtain)
    if (hash) {
      navigation.then(() =>
        requestAnimationFrame(() => {
          const target = document.getElementById(hash);
          if (!target) return;
          const top = target.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo(0, top);
          lenis?.scrollTo(top, { immediate: true, force: true });
        })
      );
    }

    setPhase("revealing");
  }, [router, lenis]);

  // The new page renders after the first scroll to top, and on phones the leftover momentum or the browser
  // bar can move it again. Hold it at the top until the curtain is gone, so no page opens cut off.
  useEffect(() => {
    if (phase !== "revealing" || pendingNav.current?.hash) return;
    let frame = 0;
    const hold = () => {
      if (window.scrollY !== 0) {
        window.scrollTo(0, 0);
        lenis?.scrollTo(0, { immediate: true, force: true });
      }
      frame = requestAnimationFrame(hold);
    };
    hold();
    return () => cancelAnimationFrame(frame);
  }, [phase, lenis]);

  const onRevealComplete = useCallback(() => {
    pendingNav.current = null;
    lenis?.start();
    setPhase("idle");
  }, [lenis]);

  return (
    <TransitionContext.Provider
      value={{
        isTransitioning: phase !== "idle",
        navigateWithTransition,
        phase,
        onCoverComplete,
        onRevealComplete,
      }}
    >
      {children}
    </TransitionContext.Provider>
  );
}
