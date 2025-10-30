import React from 'react';
import img1 from "../assets/Слой 2.png"

const Section5 = () => {
    return (
        <div>
             <div className="all w-[95%] rounded-[20px] ml-[35px] h-[400px] mt-[10px] flex justify-around items-center">
                            <img className='w-[330px] h-[360px]' src={img1} alt="" />
                            <div className="">
                                <h1 className='text-[white] font-bold text-[40px]'>Виртуальный тур по нашему складу <br />
                                     в реальном времени</h1>
                                      <p className='p mt-[20px]'>Вы можете всегда посмотреть на нашу слаженую работу на складе</p>
                                      <br />
                                     <button className='w-[180px] h-[50px] rounded-[20px] text-[white] bg-[#00C97B]'>Попробовать</button>
            
                            </div>
                        </div>
        </div>
    );
}

export default Section5;
