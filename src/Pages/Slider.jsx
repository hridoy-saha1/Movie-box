// src/components/Slider.jsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import img1 from "../assets/Spider.jpg";
import img2 from "../assets/suicide.jpg";
import img3 from "../assets/justiceleague.jpg";
import img4 from "../assets/doctor.jpg";

const slides = [
  { title: "Spider-Man: Far From Home", image: img1 },
  { title: "The Suicide Squad", image: img2 },
  { title: "Justice League", image: img3 },
  { title: "Doctor Strange: Multiverse", image: img4 },
];

const Slider = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold text-center mb-6">Featured Titles</h2>

      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        breakpoints={{
          640: { slidesPerView: 1.2 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div
              className="h-64 rounded-xl overflow-hidden shadow-lg relative"
             
            >
                <img src={slide.image} alt="" />
              {/* <div className="absolute inset-0 bg-black bg-opacity-50 flex items-end p-4">
                <h3 className="text-white text-lg font-semibold drop-shadow">
                  {slide.title}
                </h3>
              </div> */}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
