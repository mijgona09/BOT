import React from 'react';
import img1 from "../assets/GlobeHemisphereWest.png";
import img2 from "../assets/Buildings.png";
import img3 from "../assets/Notebook.png";
import img4 from "../assets/Barbell.png";
import img5 from "../assets/FileText.png";

const Section2 = () => {
    return (
        <div className="mt-24 px-4 md:px-16">
            <div className="max-w-4xl mx-auto text-center md:text-left">
                <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl mb-4">
                    OkeyPost удобная и быстрая доставка <br />
                    из Великобритании
                </h1>
                <p className="text-gray-700 text-base sm:text-lg">
                    Рассчитайте стоимость доставки из Англии к вам домой. Мы получим ваши
                    посылки на складе, при необходимости объединим несколько доставок в одну
                    и отправим их к вам надежно упакованными.
                </p>
            </div>
            <div className="mt-8 flex flex-col md:flex-row flex-wrap justify-center md:justify-between gap-6 max-w-5xl mx-auto">
                {[
                    { title: "Страна:", icon: img1, value: "Россия" },
                    { title: "Город:", icon: img2, value: "Москва" },
                    { title: "Индекс:", icon: img3, value: "Россия" },
                    { title: "Вес посылки:", icon: img4, value: "0,5" },
                    { title: "Дополнительные услуги:", icon: img5, value: "Выберите услуги" },
                ].map((item, index) => (
                    <div key={index} className="flex flex-col items-center md:items-start w-52">
                        <h2 className="font-bold">{item.title}</h2>
                        <div className="flex gap-2 items-center mt-2">
                            <img src={item.icon} alt={item.title} className="w-6 h-6"/>
                            <p>{item.value}</p>
                        </div>
                        <hr className="w-full mt-4 border-gray-300"/>
                    </div>
                ))}
            </div>
            <div className="mt-8 text-center md:text-left">
                <button className="w-44 h-12 rounded-2xl bg-[#00C97B] text-white font-semibold hover:bg-[#00b76f] transition-colors">
                    Рассчитать
                </button>
            </div>
        </div>
    );
}

export default Section2;
