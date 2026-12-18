import { useState }  from 'react';
import ImageSlider from './imageSlider.jsx'

function Events() {
  const slides = [
    { url: "/winter.png", text: "Winter Hackathon" },
    { url: "/autumn.png", text: "Autumn Hackathon" },
    { url: "/summer.png", text: "Summer Hackathon" },
  ];

  return (
    <section
      id="events"
      className="
        relative flex min-h-[100svh] w-full
        flex-col items-center justify-center
        gap-8 px-5 pt-28 pb-12
        sm:gap-10 sm:px-8
        lg:gap-12 lg:px-12
      "
    >
      <h1
        className="
          text-center font-sans font-semibold text-white
          text-4xl
          sm:text-5xl
          md:text-6xl
          xl:text-7xl
        "
      >
        Past Events
      </h1>

      <div
        className="
          relative h-[55svh] min-h-[280px] max-h-[560px]
          w-[85vw] max-w-[520px]
          sm:w-[80vw] sm:max-w-[600px]
          lg:max-w-[700px]
        "
      >
        <ImageSlider slides={slides} />
      </div>
    </section>
  );
}

export default Events;

