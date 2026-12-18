import { useState } from 'react'
import ImageSlider from './imageSlider.jsx'
function FAQSS(){
    const slides = [
    {url:"./winter.png", text:"Winter Hackathon"},
    {url:"./autumn.png", text:"Autumn Hackathon"},
    {url:"./summer.png", text:"Summer Hackathon"},
   ]

   const containerStyles = {
    
    width: '600px',
    height: '45vh',
    margin: '0 auto'
   };

    return(
          <div 
   id="events"
   className='relative flex w-full h-[100svh] min-h-[100svh] items-center justify-center px-5 py-24 '
   style={{
    boxShadow:" inset 0 0 30px 7px rgba(220, 230, 255, 0.55), inset 0 0 65px rgba(40, 80, 255, 0.18)"
   }}>
<h1
  
  className="mt-25 text-center flex-col items-center font-sans text-4xl font-semibold text-white sm:text-5xl md:text-6xl xl:text-7xl"
>
FAQS
</h1>
<div>
  <div  className='relative flex  h-[100svh] min-h-[80svh] flex-col items-center px-5 pt-25 pb-12 ' style={containerStyles}>
<ImageSlider slides = {slides}/>
  </div>

</div>
<div>
  
</div>


    
 </div>
    );
}
export default FAQSS