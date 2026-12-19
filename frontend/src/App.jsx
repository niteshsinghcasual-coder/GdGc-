import { useLocation } from 'react-router-dom';
import { useState } from 'react';
import Hero from './hero.jsx';
import './App.css';
import Profile from './Profile.jsx'
import About from './About.jsx';
import Teams from './Teams.jsx';
import Events from './Events.jsx';
import Blog from './Blog.jsx';
import Faqs from './Faqs.jsx';
import Login from './Login.jsx';
import Signup from './signup.jsx'
import {  Routes, Route , Link  } from 'react-router-dom';
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  return (
   
    <main 
    className="min-h-screen w-full"

style={{
  background:
    "radial-gradient(ellipse at 50% 75%, #3953FF 0%, #061AA7 30%, #010F75 65%, #04041E 100%)",
  border: "1px solid rgba(220, 230, 255, 0.35)",
  boxShadow:
    "inset 0 0 30px 7px rgba(220, 230, 255, 0.55), inset 0 0 65px rgba(40, 80, 255, 0.18)"
}}
>
  {/* RESPONSIVE NAVBAR */}
<header className="fixed top-0 left-0 z-50 w-full px-4 py-5 sm:px-8 lg:px-12">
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
      <a href="/" className="text-sm text-white hover:text-blue-300">Home</a>
      <a href="/#about" className="text-sm text-white hover:text-blue-300">About</a>
    <Link to="/teams" className="text-sm text-white hover:text-blue-300"> Teams </Link>
      <a href="/#events" className="text-sm text-white hover:text-blue-300">Events</a>
      <a href="/#blog" className="text-sm text-white hover:text-blue-300">Blog</a>
      <a href="/#faqs" className="text-sm text-white hover:text-blue-300">FAQs</a>
      
      
    </nav>

    {/* RIGHT SIDE BUTTONS */}
    <div className="flex items-center gap-3">
      <Link to = "/login" className="rounded-full bg-[#007BFF] px-4 py-2.5 text-xs text-white sm:px-7 sm:py-3 sm:text-sm">
        SIGN UP
      </Link>
    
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
  {menuOpen && (
    <nav className="mt-4 flex flex-col gap-4 rounded-xl border border-white/20 bg-[#050B3A]/95 p-5 shadow-xl backdrop-blur-lg md:hidden">
      {[
        ["Home","#home"],
        ["About", "#about"],
        ["Teams", "/teams"],
        ["Events", "#events"],
        ["Blog", "#blog"],
        ["FAQs", "#faqs"],
      ].map(([name, link]) => (
        name === "Teams" ? (
        <Link 

          key={name}
          to="/teams"
          onClick={() => setMenuOpen(false)}
          className ="text-sm text-white hover:text-blue-300"
          >
            {name}
          </Link>
      ) : (
         <a
          key={name}
          href={link}
          onClick={() => setMenuOpen(false)}
          className="text-sm text-white hover:text-blue-300"
        >
          {name}
        </a>
      )
       
      ))}
    </nav>
  )}
</header>
   <Routes>
    <Route
    path="/"
    element = {
      <>

      <Hero />
      <About />
      <Events />
      
      <Blog />
      <Faqs />
      
      </>
    }
    />
    <Route path="/teams" element={<Teams />} />
    
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="./profile" element={<Profile/>} />
    
   </Routes>
    </main>
    
  );
}

export default App;