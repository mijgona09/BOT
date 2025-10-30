import React from 'react';
import img1 from "../assets/Иллюстрация (3).png";
import img2 from "../assets/Иллюстрация (4).png";
import img3 from "../assets/Иллюстрация (5).png";
import img4 from "../assets/Иллюстрация (6).png";

const Section4 = () => {
    return (
        <div className="px-4 md:px-16 mt-24">
            <h1 className="text-2xl md:text-3xl font-bold mb-10 text-center md:text-left">
                4 простых шага для ваших <br /> покупки в Великобритании
            </h1>

            <div className="flex flex-col md:flex-row md:justify-between gap-10">
                {[img1, img2, img3, img4].map((img, idx) => (
                    <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left">
                        <img src={img} alt="" className="w-60 md:w-64 mb-4"/>
                        <h1 className="font-bold text-lg mb-2">
                            {idx === 0 && <>ВЫ ВЫБИРАЕТ <br /> ТОВАР</>}
                            {idx === 1 && <>ПОКУПКИ ПРИХОДЯТ <br /> НА СКЛАД</>}
                            {idx === 2 && <>ОТПРАВЛЯЕМ ИХ <br /> К ВАМ ДОМОЙ</>}
                            {idx === 3 && <>ЗАБИРАЕТЕ <br /> свою ПОСЫЛКУ</>}
                        </h1>
                        <p className="text-gray-700">
                            {idx === 0 && <>в английском магазине, оплачиваете и <span className="text-[#00C97B]">адрес склада</span> OkeyPost</>}
                            {idx === 1 && <>и появляются в вашем личном кабинете <br /> на нашем сайте</>}
                            {idx === 2 && <>в надежной упаковке, по выгодной цене и очень быстро</>}
                            {idx === 3 && <>в пункте выдачи, на почте или с курьером</>}
                        </p>
                    </div>
                ))}
            </div>

            <p className="mt-12 text-center md:text-left">
                Не хотите разбираться самостоятельно, наши мастера шопинга с радостью <br />
                купят все товары за вас.
            </p>

            <div className="mt-8 text-center md:text-left">
                <button className="w-44 h-12 rounded-2xl bg-[#00C97B] text-white font-semibold hover:bg-[#00b76f] transition-colors">
                    Быстрая покупка
                </button>
            </div>
        </div>
    );
}

export default Section4;
