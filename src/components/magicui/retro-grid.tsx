// Magic UI "Retro Grid".
export function RetroGrid() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden opacity-50 [perspective:200px]">
      <div className="absolute inset-0 [transform:rotateX(65deg)]">
        <div className="ml-[-200%] h-[300vh] w-[600vw] animate-retro-grid bg-[linear-gradient(to_right,rgba(212,132,90,0.35)_1px,transparent_0),linear-gradient(to_bottom,rgba(212,132,90,0.35)_1px,transparent_0)] bg-[length:60px_60px] [transform-origin:100%_0_0] motion-reduce:animate-none" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0b09] to-transparent to-90%" />
    </div>
  );
}
