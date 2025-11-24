// Componente da barra de progresso
"use client";

export function ProgressBar() {
  return (
    <div
      className="progress-bar fixed left-0 top-0 z-50 h-[7px] w-full origin-left scale-x-0 bg-white"
      style={{ willChange: "transform" }}
    />
  );
}
