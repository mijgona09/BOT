import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import img1 from "../assets/Лого.png";
import img2 from "../assets/User.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="shadow-sm bg-white fixed top-0 left-0 w-full z-50"
    >
      <nav className="flex justify-between items-center px-6 py-4 md:px-16">
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="flex items-center gap-2"
        >
          <img className="w-[120px] md:w-[150px]" src={img1} alt="Логотип" />
        </motion.div>

        <div className="hidden md:flex gap-6 text-[14px] font-medium">
          {[
            { name: "Как покупать", path: "/Home2" },
            { name: "Распродажи" },
            { name: "Цены" },
            { name: "Помощь" },
            { name: "Бонусы" },
            { name: "Блог" },
            { name: "Магазины" },
          ].map((item, i) =>
            item.path ? (
              <Link
                key={i}
                to={item.path}
                className="hover:text-[#00D981] transition-colors duration-200"
              >
                {item.name}
              </Link>
            ) : (
              <p
                key={i}
                className="hover:text-[#00D981] cursor-pointer transition-colors duration-200"
              >
                {item.name}
              </p>
            )
          )}
        </div>

        <div className="hidden md:flex gap-3 items-center">
          <motion.img
            src={img2}
            alt="User"
            whileHover={{ rotate: 10, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 200 }}
          />
          <p className="text-[13px] hover:text-[#00D981] cursor-pointer transition-colors duration-200">
            Вход
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-[150px] h-[40px] ml-[10px] rounded-[20px] bg-[#00D981] text-white text-[13px] transition-transform duration-200"
          >
            Связаться с нами
          </motion.button>
        </div>
        <div className="md:hidden flex items-center">
          <button onClick={toggleMenu} className="text-gray-700">
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden flex flex-col items-center bg-white shadow-md py-4 space-y-4"
          >
            {[
              "Как покупать",
              "Распродажи",
              "Цены",
              "Помощь",
              "Бонусы",
              "Блог",
              "Магазины",
            ].map((item, i) => (
              <p
                key={i}
                className="text-[14px] hover:text-[#00D981] transition-colors duration-200 cursor-pointer"
              >
                {item}
              </p>
            ))}

            <div className="flex items-center gap-2 pt-4 border-t w-[80%] justify-center">
              <img src={img2} alt="User" className="w-[24px]" />
              <p className="text-[13px]">Вход</p>
            </div>

            <button className="w-[80%] h-[40px] rounded-[20px] bg-[#00D981] text-white text-[13px]">
              Связаться с нами
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
