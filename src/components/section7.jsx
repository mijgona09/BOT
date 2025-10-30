import React from 'react';
import img1 from "../assets/фон (2).png"
import img2 from "../assets/рейтинг.png"
import img3 from "../assets/фон (3).png"
import img4 from "../assets/фон (4).png"
import img5 from "../assets/фон (5).png"
import img6 from "../assets/EnvelopeSimpleOpen.png"

const Section7 = () => {
    return (
        <div>
             <h1 className='text-[30px] font-bold mt-[100px] ml-[40px]'>Отзывы и цитаты блогеров:</h1>
             <div className="flex justify-around mt-[70px]">
                <div className="flex items-center gap-[40px]">
                    <img src={img1} alt="" />
                    <div className="">
                        <h1 className='font-bold'>NIKOLAY S</h1>
                        <img src={img2} alt="" />
                        <p>Ваша доставка самая быстрая и дешёвая!!!</p>
                        <br />
                        <br />
                        <h1 className='font-bold'>Дата: <span className='text-[grey]'>16 Ноября 2021</span></h1>
                        <h1 className='font-bold'>Город: <span className='text-[grey]'>Санкт-Петербург</span></h1>
                    </div>
                </div>
                <div className="flex items-center gap-[40px]">
                    <img src={img3} alt="" />
                    <div className="">
                        <h1 className='font-bold'>DMITRIY D</h1>
                        <img src={img2} alt="" />
                        <p>Пуховик Levi’s c eBay. Всё приехало <br />
                             быстро и целым.</p>
                        <br />
                        <br />
                        <h1 className='font-bold'>Дата: <span className='text-[grey]'>16 Ноября 2021</span></h1>
                        <h1 className='font-bold'>Город: <span className='text-[grey]'>Москва</span></h1>
                    </div>
                </div>
             </div>
             <div className="flex justify-around mt-[50px]">
                <div className="flex items-center gap-[40px]">
                    <img src={img4} alt="" />
                    <div className="">
                        <h1 className='font-bold'>VLADIMIR E</h1>
                        <img src={img2} alt="" />
                        <p>Огонь, как всегда! Отдельное спасибо за <br />
                             доп.упаковку, часики от Apple пришли в <br />
                              простом бумажном пакете </p>
                        <br />
                        <h1 className='font-bold'>Дата: <span className='text-[grey]'>16 Ноября 2021</span></h1>
                        <h1 className='font-bold'>Город: <span className='text-[grey]'>Санкт-Петербург</span></h1>
                    </div>
                </div>
                <div className="flex items-center gap-[40px]">
                    <img src={img5} alt="" />
                    <div className="">
                        <h1 className='font-bold'>Оксана</h1>
                        <img src={img2} alt="" />
                        <p>Очень быстро, надежно! Как всегда <br />
                             большое спасибо за работу!</p>
                        <br />
                        <br />
                        <h1 className='font-bold'>Дата: <span className='text-[grey]'>16 Ноября 2021</span></h1>
                        <h1 className='font-bold'>Город: <span className='text-[grey]'>Odintsovo</span></h1>
                    </div>
                </div>
             </div>
            <button className='ml-[40px] mt-[50px] w-[180px] h-[50px] rounded-[20px] text-[white] bg-[#00C97B]'>Все отзывы</button>         
            <h1 className='text-[30px] font-bold mt-[100px] ml-[40px]'>Ваш личный адрес в Великобритании  для покупок</h1>
            <p className='ml-[40px] mt-[20px]'>С нами вы получаете целых два адреса в UK! У нас есть два склада для приема посылок – в Лондоне и Манчестере. Указывайте в магазине тот из них, отправка <br />
                 на который обойдется дешевле (или покупка будет без налогов). Чаще всего в Лондоне наши клиенты заказывают одежду и <br />
                  обувь, а в Манчестер идут гаджеты и всё остальное. С OkeyPost вы всегда получаете максимальную выгоду!
                  <br />
                  При доставке из UK в Россию все ваши товары обязательно страхуются. Прием посылок на наш склад, их обработка, удаление лишних коробок, хранение <br />
                   сроком до 70 дней – у нас полностью бесплатно. Мы также бесплатно проводим объединение посылок из разных магазинов в одну. Это необходимо для <br />
                    снижения стоимости доставки посылок из UK в Россию.
                    <br />
                    У нас самая выгодная доставка! От $11.99 за посылку! А если у вас есть какие-то особенные требования, вроде проверки техники или дополнительной пленки для <br />
                    самых хрупких товаров, – операторы нашего склада с радостью выполнят их по спецзапросу.
                    <br />
                    Okeypost.com – это надежно, быстро и выгодно. А в наших соцсетях вы всегда найдете информацию о лучших скидках fyukbqcrb магазинов. Не <br />
                     заходить в Черную пятницу или Prime Day, крутые акции проходят каждый день!
                    <br /></p>
                    <div className="all items-center w-[95%] ml-[35px] mt-[90px] h-[250px] flex justify-around rounded-[20px]">
                        <h1 className='text-[white] font-bold text-[30px]'>Подпишитеть и будьте в курсе <br />
                            всех скидок и акций магазинов <br />
                             Великобритании!</h1>
                             <div className="flex gap-[10px] items-center">
                             <div className="">
                                <img src={img6} alt="" />
                                <p className='p'>Введите ваш email</p>
                                <div className="">
                                    <hr className='text-[white] w-[300px]' />
                                </div>
                             </div>
                                         <button className='ml-[40px] mt-[50px] w-[180px] h-[50px] rounded-[20px] text-[white] bg-[#00C97B]'>Подписаться</button>         

                             </div>
                    </div>
        </div>
    );
}

export default Section7;
