import React from "react";
import "./movieSwiper.css";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow } from "swiper/modules";

function MovieSwiper({ slides, slideChange }) {
  console.log("slide page ");  
  return (
    <Swiper
      effect={"coverflow"}
      grabCursor={true}
      slidesPerView={"auto"}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      coverflowEffect={{
        rotate: 50,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: true,
      }}
      loop={true}
      modules={[Autoplay, EffectCoverflow]}
      className="movieSwiper"
    >
      {slides.slice(0, 10).map((slide) => (
        <SwiperSlide key={slide.id}>
          <img src={slide.poster_path} alt="Preview Image" onClick={() => slideChange(slide.id)}/>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default MovieSwiper;
