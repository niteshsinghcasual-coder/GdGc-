import { useState } from 'react';
const ImageSlider = ({slides}) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const sliderStyles = {
        width:`100%`,
        height:`100%`,
        position:'relative'
    }
    const slideStyles = {
        width: '100%',
        height: '100%',
       backgroundImage:`url(${slides[currentIndex].url})`,
       borderRadius: '10px',
       backgroundPosition:'center', 
       backgroundSize:"contain",
       backgroundRepeat:"no-repeat",

    }
    const leftArrowStyles = {
        position:'absolute',
        top:'50%',
        transform: 'translateY(-50%)',
        left:'32px',
        fontSize: '45px',
        color:'white',
        zIndex:1,
        cursor:'pointer',
    };
    const rightArrowStyles = {
        position:'absolute',
        top:'50%',
        transform: 'translateY(-50%)',
        right:'32px',
        fontSize: '45px',
        color:'white',
        zIndex:1,
        cursor:'pointer',
    };
    const goToPrev = () =>{
        const isFirstSlide = currentIndex === 0
        const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);

    }

    const goToNext = () => {
        const isLastSlide = currentIndex === slides.length -1
        const newIndex = isLastSlide ? 0: currentIndex + 1;
        setCurrentIndex(newIndex)
    }
    const toWebsite = () =>{
        <a href='www.google.com'></a>
    }
   return (
  <div className="relative flex h-full w-full flex-col items-center">

    <div className="relative min-h-0 w-full flex-1">

      <button
        type="button"
        style={leftArrowStyles}
        onClick={goToPrev}
      >
        《
      </button>

      <button
        type="button"
        style={rightArrowStyles}
        onClick={goToNext}
      >
        》
      </button>

      <a
        href="https://your-external-website.com"
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full w-full"
      >
        <div style={slideStyles}></div>
      </a>

    </div>

    <p className="mt-3 text-center font-poppins text-base font-semibold text-white sm:text-xl md:text-2xl">
      {slides[currentIndex].text}
    </p>

  </div>
);
}
export default ImageSlider;