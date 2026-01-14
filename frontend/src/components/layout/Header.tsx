import React from "react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50 p-4 flex justify-between items-center">
      <div className="text-xl font-bold">Developer Portfolio</div>
      <nav>
        <ul className="flex gap-4">
          <li><a href="#home">Главная</a></li>
          <li><a href="#portfolio">Портфолио</a></li>
          <li><a href="#about">О нас</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
