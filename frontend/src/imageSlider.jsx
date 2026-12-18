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
        tranform: 'translate(0, -50%)',
        left:'32px',
        fontSize: '45px',
        color:'white',
        zIndex:1,
        cursor:'pointer',
    };
    const rightArrowStyles = {
        position:'absolute',
        top:'50%',
        tranform: 'translate(0, -50%)',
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
        <div className='flex justify-center items-center' style={sliderStyles}>
            <div className='shadow-black/50' style={leftArrowStyles} onClick={goToPrev}>《 </div>
            <div style={rightArrowStyles} onClick={goToNext}>》 </div>
            <div style={slideStyles} onClick={toWebsite}>
                <div>
                   <p className="mt-95 text-center font-poppins text-xl font-semibold text-black sm:text-2xl">
  {slides[currentIndex].text}
</p>

  <div style={slideStyles}></div>

                </div>
                </div>
        </div>
    );
}
export default ImageSlider;