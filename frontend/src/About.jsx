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
