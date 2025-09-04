import React from "react";
import type { CardType } from "../../types/CardType";

const Card: React.FC<CardType> = ({ imageUrl, altText, Title, Subtitle }) => {
  return (
    <div className='card'>
      <img src={imageUrl} alt={altText} />
      <div className='absolute inset-0 flex flex-col justify-center items-center text-center p-4 bg-black/40 transition-all duration-500'>
        <h3 className='text-2xl md:text-3xl text-white font-bold'>{Title}</h3>
        <p className='text-white mt-1'>{Subtitle}</p>
      </div>
    </div>
  );
};

export default Card;
