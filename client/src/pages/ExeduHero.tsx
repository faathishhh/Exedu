export default function ExeduHero() {
  return (
    <>
      <video
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom motion-reduce:hidden"
        src="/videos/exedu-hero.mp4?v=6"
        poster="/videos/exedu-hero-poster.jpg"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F9F9F9]/80 via-[#F9F9F9]/25 to-transparent" />
    </>
  );
}