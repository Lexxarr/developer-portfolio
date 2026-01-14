import React from "react";
import OrderForm from "../forms/OrderForm";

const HomeSection = ({ data }: any) => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center bg-gray-50 p-8">
      <h1 className="text-4xl font-bold mb-4">{data?.ru?.title || "Главная"}</h1>
      <p className="text-lg mb-6">{data?.ru?.description || "Описание главной секции"}</p>
      <OrderForm />
    </section>
  );
};

export default HomeSection;
