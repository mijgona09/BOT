import React from 'react';
import img1 from "../assets/Иллюстрация (2).png";

const Section1 = () => {
    return (
        <div className="mt-24 px-4 md:px-16">
            <div className="all w-full bg-[#1F1F1F] rounded-2xl flex flex-col md:flex-row items-center justify-around p-6 gap-6">
                <img 
                    src={img1} 
                    alt="Shopping Help" 
                    className="w-64 sm:w-72 md:w-[330px] h-auto"
                />

                <div className="text-center md:text-left max-w-lg">
                    <h1 className="text-white font-bold text-2xl sm:text-3xl md:text-4xl leading-snug">
                        Поручите нашим мастерам шопинга оформить <br />
                        заказы в английских магазинах и освободите время <br />
                        для более важных дел.
                    </h1>

                    <p className="p text-gray-300 mt-4 text-base sm:text-lg">
                        Такой способ покупки также подойдёт, если магазин принимает только английские карты.
                    </p>

                    <button className="mt-6 w-44 h-12 rounded-2xl bg-[#00C97B] text-white font-semibold hover:bg-[#00b76f] transition-colors">
                        Попробовать
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Section1;
