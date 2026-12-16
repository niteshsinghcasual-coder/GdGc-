import { useState } from 'react';
export default function About() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (          
      <div 
      id="about"
      className="
  relative z-10 mx-auto grid w-full max-w-6xl
  grid-cols-1 items-center
  gap-5 px-5 pt-24 pb-8
  sm:gap-7 sm:px-8
  md:gap-6
  lg:min-h-[100svh] lg:grid-cols-2
  lg:gap-12 lg:px-12 lg:py-20
"
   
      >

        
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
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/30 text-2xl text-white md:hidden gap:10px"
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
        <div>
                 <p className="text-[#FFF] font-poppins text-3xl leading-tight text-white sm:text-4xl lg:text-6xl item-center gap-10px">
        What is GDGC ?
      </p>
       <p className="mt-3 max-w-xl font-poppins text-base md:text-xl leading-relaxed text-white sm:text-lg lg:text-xl ">
        GDGCs are campus-based groups specifically designed to support aspiring
        developers on university campuses to learn and build successfully with
        Google technologies.
      </p>
         
        </div>
     <img className="mx-auto block w-full max-w-[560px] max-h-[42svh] object-contain sm:max-h-[42svh] lg:max-h-[65svh]"
        src="/aboutimage.png"
        className=" w-full h-auto object-contain "
        alt="main gdgc image 1"
      />
      </div>
      
     

     
    
  );
}
