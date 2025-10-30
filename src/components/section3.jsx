import React from 'react';
import img1 from "../assets/Иконка (9).png";
import img2 from "../assets/Vector 9.png";
import img3 from "../assets/Group 30.png";
import img4 from "../assets/Иконка (11).png";

const Section3 = () => {
    return (
        <div className="mt-36 px-4 md:px-16">
            <h1 className="font-bold text-2xl md:text-3xl mb-8">Варианты доставки:</h1>

            <div className="flex flex-col gap-10">
                {/* First option */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-4 font-bold">
                        <img src={img1} alt="" className="w-10 h-10"/>
                        <h1>Почта России</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <img src={img2} alt="" className="w-6 h-6"/>
                        <div>
                            <p>Сроки:</p>
                            <h1 className="font-bold">10-14 дней</h1>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <img src={img2} alt="" className="w-6 h-6"/>
                        <div>
                            <p>Стоимость доставки:</p>
                            <h1 className="font-bold">от £27.00</h1>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <img src={img2} alt="" className="w-6 h-6"/>
                        <div>
                            <p>Итого:</p>
                            <h1 className="font-bold">£41.99</h1>
                        </div>
                    </div>
                </div>

                {/* Second option */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-4 font-bold">
                        <img src={img3} alt="" className="w-10 h-10"/>
                        <h1>Почта России</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <img src={img2} alt="" className="w-6 h-6"/>
                        <div>
                            <p>Сроки:</p>
                            <h1 className="font-bold">10-14 дней</h1>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <img src={img2} alt="" className="w-6 h-6"/>
                        <div>
                            <p>Стоимость доставки:</p>
                            <h1 className="font-bold">от £27.00</h1>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <img src={img2} alt="" className="w-6 h-6"/>
                        <div>
                            <p>Итого:</p>
                            <h1 className="font-bold">£41.99</h1>
                        </div>
                    </div>
                </div>

                {/* Third option */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-4 font-bold">
                        <img src={img4} alt="" className="w-10 h-10"/>
                        <h1>Почта России</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <img src={img2} alt="" className="w-6 h-6"/>
                        <div>
                            <p>Сроки:</p>
                            <h1 className="font-bold">10-14 дней</h1>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <img src={img2} alt="" className="w-6 h-6"/>
                        <div>
                            <p>Стоимость доставки:</p>
                            <h1 className="font-bold">от £27.00</h1>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <img src={img2} alt="" className="w-6 h-6"/>
                        <div>
                            <p>Итого:</p>
                            <h1 className="font-bold">£41.99</h1>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Section3;
