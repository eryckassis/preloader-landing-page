// Componente de texto animado (descrição e header)
"use client";

export function PreloaderHeader() {
  return (
    <div className="preloader-header fixed z-20 flex w-full translate-y-[60svh] items-center justify-center origin-top">
      <a
        href="#"
        className="block font-agdasima text-[7.5rem] font-semibold uppercase leading-[0.9] text-white"
        style={{ willChange: "transform" }}
      >
        Nordic Studio
      </a>
    </div>
  );
}

export function PreloaderCopy() {
  return (
    <div className="preloader-copy absolute bottom-20 left-1/2 w-[30%] -translate-x-1/2 text-white">
      <p className="text-center text-sm font-medium uppercase">
        A visual storyteller focused on shaping timeless fashion narratives
        through bold composition and refined tone.
      </p>
    </div>
  );
}
