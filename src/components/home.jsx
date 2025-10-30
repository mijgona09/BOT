import React from 'react';
import img1 from "../assets/Иллюстрация (1).png";
import img2 from "../assets/image.png";
import img3 from "../assets/Иконка.png";
import img4 from "../assets/Иконка (1).png";
import img5 from "../assets/Иконка (2).png";
import img6 from "../assets/Иконка (3).png";
import img7 from "../assets/Иконка (4).png";
import img8 from "../assets/Иконка (5).png";
import img9 from "../assets/фон.png";
import img10 from "../assets/Футболка.png";
import img11 from "../assets/Куртка.png";
import img12 from "../assets/фон (1).png";
import img13 from "../assets/Джинсы.png";
import Card1 from './card1';
import Section1 from './section1';
import Section2 from './section2';
import Section3 from './section3';
import Section4 from './section4';
import Section5 from './section5';
import Section6 from './section6';
import Section7 from './section7';

const Home = () => {
    return (
        <div className="px-4 md:px-16">
            <div className="all  rounded-[20px] w-full max-w-[1200px] mx-auto  h-auto md:h-[100vh] text-white flex flex-col md:flex-row justify-around items-center mt-10 md:mt-10 gap-8">
                <div className="flex-1 font-bold text-center md:text-left">
                    <h1 className='h1 ml-[30px] text-4xl md:text-6xl mb-4 leading-tight'>
                        Доставка товаров <br /> из Великобритании <br /> в Россию
                    </h1>
                    <p className='p ml-[30px] mb-6 text-base md:text-lg'>
                        Начните экономить до 80% на шопинге. Регистрируйтесь в OkeyPost, чтобы покупать со скидками в UK одежду, обувь, гаджеты известных брендов и безопасно отправлять вещи в Россию.
                    </p>
                    <button className='ml-[30px] w-44 h-12 rounded-2xl bg-[#00C97B] text-white font-semibold hover:bg-[#00b76f] transition-colors'>
                        Получить адрес в UK
                    </button>
                </div>
                <div className="flex-1">
                    <img src={img1} alt="" className="w-full max-w-md mx-auto h-auto"/>
                </div>
            </div>
            <div className="mt-20 max-w-[1200px] mx-auto text-center">
                <h1 className='text-3xl md:text-4xl font-bold mb-8'>Насколько выгодно покупать?</h1>
                <div className="flex flex-wrap justify-center gap-6">
                    <img src={img2} alt="" className="w-40 md:w-48"/>
                    {[img3, img4, img5, img6, img7, img8].map((icon, i) => (+=
                        <div key={i} className="flex flex-col items-center gap-2">
                            <img src={icon} alt="" className="w-12 md:w-16"/>
                            <p className="text-sm md:text-base">{["Одежда","Электроника","Аксессуары","Для детей","Для спорта","Косметика"][i]}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-20 max-w-[1200px] mx-auto flex flex-col md:flex-row justify-around items-center gap-8 flex-wrap text-center md:text-left">
                <div className="flex-1">
                    <h2 className='text-lg md:text-xl font-bold mb-4'>Columbia Barlow Pass 550 Turbodown Jacket</h2>
                    <div className="flex items-center justify-center md:justify-start gap-4 w-full max-w-sm h-20 bg-[#e2f5f8] rounded-lg mb-4">
                        <img src={img9} alt="" className="h-12 md:h-16 ml-4"/>
                        <div>
                            <p className="text-sm">Цена в России</p>
                            <h3 className='font-bold'>7891,46₽</h3>
                        </div>
                    </div>
                    <img src={img10} alt="" className="w-full max-w-sm h-auto"/>
                </div>

                <div className="flex-1">
                    <img src={img11} alt="" className="w-full max-w-sm h-auto mx-auto"/>
                    <p className="mt-2">Срок доставки примерно 10 дней</p>
                    <h3 className="font-bold">
                        Вы экономите до <span className='text-[#01CD7D]'>$119.56</span>
                    </h3>
                </div>
                <div className="flex-1">
                    <h2 className='text-lg md:text-xl font-bold mb-4'>
                        Доставка одежды из Великобритании от <span className='text-[#01CD7D]'>£7.79</span>
                    </h2>
                    <div className="flex items-center justify-center md:justify-start gap-4 w-full max-w-sm h-20 bg-[#e2f5f8] rounded-lg mb-4">
                        <img src={img12} alt="" className="h-12 md:h-16 ml-4"/>
                        <div>
                            <p className="text-sm">Цена в UK</p>
                            <h3 className='font-bold text-[#01CD7D]'>£80.62</h3>
                        </div>
                    </div>
                    <img src={img13} alt="" className="w-full max-w-sm h-auto"/>
                </div>
            </div>
            <Card1/>
            <Section1/>
            <Section2/>
            <Section3/>
            <Section4/>
            <Section5/>
            <Section6/>
            <Section7/>
        </div>
    );
}

export default Home;
