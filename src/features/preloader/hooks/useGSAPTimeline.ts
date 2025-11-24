"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/shared/lib/gsap/plugins";

/**
 * Hook para criar e gerenciar GSAP Timeline
 *
 * PRINCÍPIO: Single Responsibility - apenas criação de timeline
 * BENEFÍCIO: Reutilizável em qualquer feature que precise de timeline
 *
 * ⚠️ useEffect aqui é VÁLIDO - sincronização com sistema externo (GSAP)
 * Config é estático neste projeto (YAGNI - não precisa de memo complexo)
 */
export function useGSAPTimeline(config?: gsap.TimelineVars) {
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    // Criar timeline apenas no cliente
    timelineRef.current = gsap.timeline(config);

    // Cleanup: matar timeline ao desmontar
    return () => {
      timelineRef.current?.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Seguro: config é estático neste projeto

  return timelineRef;
}
