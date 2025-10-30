import React from 'react';
import img1 from "../assets/Иконка (13).png"
import img2 from "../assets/Иконка (14).png"
import img3 from "../assets/Иконка (15).png"

const Section6 = () => {
    return (
        <div>
            <h1 className='text-[30px] font-bold mt-[100px] ml-[40px]'>120 000 довольных клиентов в России <br />
                 уже сделали свой выбор</h1>
                 <p className='ml-[40px] mt-[15px]'>За последний год десятки тысяч наших клиентов заказали <br />
                     товары из Англии и оставили 19 633 отзыва</p>
                     <div className="flex justify-around mt-[70px]">
                        <div className="">
                            <img src={img1} alt="" />
                            <h1 className='font-bold'>Больше не значит дороже</h1>
                            <p>С ростом веса посылки цена за каждые 0.5 кг <br />
                                 уменьшается в прогрессии.</p>
                        </div>
                        <div className="">
                            <img src={img2} alt="" />
                            <h1 className='font-bold'>Быстрая обработка посылок</h1>
                            <p>Посылка обрабатывается не дольше 48 часов <br />
                                 после поступления на склад.</p>
                        </div>
                        <div className="">
                            <img src={img3} alt="" />
                            <h1 className='font-bold'>SMS-уведомления</h1>
                            <p>Отслеживайте весь процесс с помощью <br />
                                 sms-уведомлений.</p>
                        </div>
                     </div>
        </div>
    );
}

export default Section6;
