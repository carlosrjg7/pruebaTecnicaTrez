import Card from "../card/Card";
import type { CardType } from "../../types/CardType";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useState } from "react";

interface SliderProps {
  imagenes: CardType[];
}

const Slider = ({ imagenes }: SliderProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === imagenes.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? imagenes.length - 1 : prevIndex - 1
    );
  };

  return (
    <div
      className='w-full mx-auto relative'
      style={{
        backgroundImage: `url(${imagenes[currentIndex].imageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: "background-image 0.5s ease-in-out",
      }}
    >
      <button
        onClick={prevSlide}
        className='absolute left-0 top-1/2 transform -translate-y-1/2 z-10 text-white'
      >
        <IoIosArrowBack size={60} />
      </button>
      <div>
        <div className='flex items-center justify-center relative overflow-hidden w-full h-screen'>
          {imagenes?.map((imagen, index) => {
            const offset = index - currentIndex;
            const translateX = offset * 100;
            const scale = offset === 0 ? 1 : 0.8;
            const zIndex = offset === 0 ? 20 : 10;
            const opacity = offset === 0 ? 1 : 0.5;

            return (
              <div
                key={index}
                className='absolute top-0 left-1/2 -translate-x-1/2 transition-all duration-500 ease-in-out'
                style={{
                  transform: `translateX(${translateX}%) scale(${scale})`,
                  opacity: opacity,
                  zIndex: zIndex, // React acepta números
                }}
              >
                <Card
                  key={index}
                  imageUrl={imagen?.imageUrl}
                  altText={imagen?.altText}
                  Title={imagen?.Title}
                  Subtitle={imagen?.Subtitle}
                />
              </div>
            );
          })}
        </div>
      </div>
      <button
        onClick={nextSlide}
        className='absolute right-0 top-1/2 transform -translate-y-1/2 z-10 text-white'
      >
        <IoIosArrowForward size={60} />
      </button>
    </div>
  );
};

export default Slider;
