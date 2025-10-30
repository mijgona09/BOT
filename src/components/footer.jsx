import React from 'react';
import img1 from "../assets/Лого.png"
import img2 from "../assets/Соцсети.png"

const Footer = () => {
    return (
        <div>
            <div className="flex justify-evenly mt-[90px] ">
                <div className="">
                    <img className='w-[160px]' src={img1} alt="" />
                    <br />
                   <img className='w-[120px]' src={img2} alt="" />
                </div>
                <div className="">
                    <h1 className='text-[18px] font-bold'>О компании</h1>
                    <p>Услуги</p>
                    <p>Цены</p>
                    <p>Отзывы</p>
                    <p>Контакты</p>
                    <p>Вакансии</p>
                    <p>Соглашение о персональных данных</p>
                    <p>Условия использования</p>
                </div>
                <div className="">
                    <h1 className='text-[18px] font-bold'>Полезное</h1>
                    <p>Как работает наш сервис</p>
                    <p>Как покупать с оператором</p>
                    <p>Ответы на частые вопросы</p>
                    <p>Популярные магазины</p>
                    <p>Черный список магазинов</p>
                    <p>Актуальные распродажи</p>
                </div>
                <div className="text-[13px]">
                    <h1 className='text-[18px] font-bold'>Спецпроекты</h1>
                    <p>50% на первую доставку</p>
                    <p>Скидки для постоянных клиентов</p>
                    <p>Реферальная программа</p>
                    <p>Кэшбек Mr. Rebates и Rakuten</p>
                    <p>Stop Fraud</p>
                </div>
            </div>
            <hr className='mt-[50px]' />
            <p className='text-[13px] text-center mt-[40px]'>© 2021 Okeypost . Все права защищены.</p>
        </div>
    );
}

export default Footer;
