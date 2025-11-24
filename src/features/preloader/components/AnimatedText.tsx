'use client';

export function PreloaderHeader() {
  return (
    <div className="preloader-header fixed z-20 flex w-full origin-top translate-y-[60svh] items-center justify-center">
      <a
        href="#"
        className="font-agdasima block text-[7.5rem] leading-[0.9] text-white uppercase"
        style={{
          letterSpacing: '1.4rem' /* ✅ Espaçamento leve */,
          fontWeight: 700 /* ✅ Bold */,
          willChange: 'transform',
        }}
      >
        Nordic Studios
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
