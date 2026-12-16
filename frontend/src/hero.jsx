import { useState } from 'react';
export default function MainFrame() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
   <div
  className="relative w-full h-[100svh] min-h-[600px] overflow-hidden"
  style={{
    // background:
    //   "radial-gradient(ellipse at 50% 75%, #3953FF 0%, #061AA7 30%, #010F75 65%, #04041E 100%)",

    // border: "1px solid rgba(220, 230, 255, 0.35)",

    boxShadow:
      "inset 0 0 30px 7px rgba(220, 230, 255, 0.55), inset 0 0 65px rgba(40, 80, 255, 0.18)"
  }}
>

      {/* NAVBAR */}
 
{/* RESPONSIVE NAVBAR */}
<header className="absolute top-0 left-0 z-50 w-full px-4 py-5 sm:px-8 lg:px-12">
  <div className="mx-auto flex w-full max-w-[1276px] items-center justify-between">

    {/* LOGO */}
    <div className="flex shrink-0 items-center gap-3">
      <img
        src="/logo.jpg"
        alt="GDGC Logo"
        className="h-10 w-10 rounded-full object-contain sm:h-12 sm:w-12"
      />
      <span className="text-lg font-semibold text-white sm:text-xl">
        GDGC
      </span>
    </div>

    {/* DESKTOP NAVIGATION */}
    <nav className="hidden items-center gap-5 md:flex lg:gap-9">
      <a href="#about" className="text-sm text-white hover:text-blue-300">About</a>
      <a href="#teams" className="text-sm text-white hover:text-blue-300">Teams</a>
      <a href="#events" className="text-sm text-white hover:text-blue-300">Events</a>
      <a href="#blog" className="text-sm text-white hover:text-blue-300">Blog</a>
      <a href="#faqs" className="text-sm text-white hover:text-blue-300">FAQs</a>
    </nav>

    {/* RIGHT SIDE BUTTONS */}
    <div className="flex items-center gap-3">
      <button className="rounded-full bg-[#007BFF] px-4 py-2.5 text-xs text-white sm:px-7 sm:py-3 sm:text-sm">
        SIGN UP
      </button>

      {/* MOBILE MENU BUTTON */}
      <button
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/30 text-2xl text-white md:hidden"
      >
        {menuOpen ? "×" : "☰"}
      </button>
    </div>
  </div>

  {/* MOBILE DROPDOWN MENU */}
  {menuOpen && (
    <nav className="mt-4 flex flex-col gap-4 rounded-xl border border-white/20 bg-[#050B3A]/95 p-5 shadow-xl backdrop-blur-lg md:hidden">
      {[
        ["About", "#about"],
        ["Teams", "#teams"],
        ["Events", "#events"],
        ["Blog", "#blog"],
        ["FAQs", "#faqs"],
      ].map(([name, link]) => (
        <a
          key={name}
          href={link}
          onClick={() => setMenuOpen(false)}
          className="text-sm text-white hover:text-blue-300"
        >
          {name}
        </a>
      ))}
    </nav>
  )}
</header>


      {/* HERO HEADING */}
      <h1
  aria-label="GDGC"
  className="absolute left-1/2 top-[27%] w-[95%] -translate-x-1/2 text-center font-sans text-[clamp(3rem,9vw,6.25rem)] font-semibold leading-none tracking-[-0.025em]"
>
  <span className="text-[#4285F4]">G</span>
  <span className="text-[#EA4335]">D</span>
  <span className="text-[#FBBC05]">G</span>
  <span className="text-[#34A853]">C</span>
</h1>

      {/* HERO SUBTITLE */}
      <p className="absolute left-1/2 top-[47%] w-[90%] max-w-[927px] -translate-x-1/2 text-center font-sans text-[clamp(1rem,2.2vw,1.875rem)] leading-relaxed tracking-wide text-white/70">
        Join a community of Learners, Coders, innovators
      </p>

      {/* JOIN BUTTON */}
      <button className="absolute left-1/2 top-[61%] -translate-x-1/2 whitespace-nowrap rounded-full bg-[#007BFF] px-7 py-3 text-sm text-white transition hover:bg-blue-500">
        Join the Future
      </button>

    </div>
  );
}
