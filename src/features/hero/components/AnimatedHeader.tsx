// Componente do header animado do Hero
"use client";

interface HeaderRowProps {
  text: string;
}

function HeaderRow({ text }: HeaderRowProps) {
  return (
    <div className="header-row">
      <div
        className="divider relative h-1[1.5px] w-full origin-left scale-x-0 bg-black/20"
        style={{ willChange: "transform" }}
      />
      <h1
        className="text-center text-[8rem] font-normal uppercase leading-none tracking-[-0.5rem]"
        style={{ willChange: "transform" }}
      >
        {text}
      </h1>
    </div>
  );
}

export function AnimatedHeader() {
  return (
    <>
      <HeaderRow text="A Vision" />
      <HeaderRow text=" Captured Through" />
      <HeaderRow text="Nordic Studio" />
    </>
  );
}
