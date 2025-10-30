import React from 'react';
import { motion } from 'framer-motion';
import img1 from "../assets/Иконка (6).png";
import img2 from "../assets/Vector 2.png";
import img3 from "../assets/Иконка (7).png";
import img4 from "../assets/Иконка (8).png";
import img5 from "../assets/Group 4 (1).png";

const cards = [
    { img: img1, title: "Экономия до 70%" },
    { img: img3, title: "Только подлинная продукция" },
    { img: img4, title: "Оперативная доставка" },
    { img: img5, title: "Огромный выбор товаров" },
];

const Card1 = () => {
    return (
        <div className="px-4 md:px-16 mt-20">
            <div className="flex flex-col md:flex-row justify-evenly gap-10">
                {cards.map((card, index) => (
                    <motion.div
                        key={index}
                        className="flex flex-col md:flex-row items-center gap-4 bg-white p-4 rounded-2xl shadow-lg"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                    >
                        <img src={card.img} alt="" className="w-20 h-20 md:w-24 md:h-24"/>
                        <h1 className="font-bold text-center md:text-left text-lg md:text-xl">
                            {card.title.split(' ').map((line, i) => (
                                <span key={i} className="block">{line}</span>
                            ))}
                        </h1>
                        {index !== cards.length - 1 && (
                            <img src={img2} alt="" className="hidden md:block h-24 ml-8"/>
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Card1;
