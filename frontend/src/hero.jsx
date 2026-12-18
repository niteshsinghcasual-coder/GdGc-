import { useState } from 'react';
export default function MainFrame() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
   <div id='home'
  className="relative w-full h-[100svh] min-h-[600px] overflow-hidden"
  style={{
    // background:
    //   "radial-gradient(ellipse at 50% 75%, #3953FF 0%, #061AA7 30%, #010F75 65%, #04041E 100%)",

    // border: "1px solid rgba(220, 230, 255, 0.35)",

    // boxShadow:
    //  "inset 0 0 30px 7px rgba(220, 230, 255, 0.55), inset 0 0 65px rgba(40, 80, 255, 0.18)"
  }}
>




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
