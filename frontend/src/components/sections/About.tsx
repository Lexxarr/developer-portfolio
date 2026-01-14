import React from "react";

const AboutSection = ({ data }: any) => {
  return (
    <section id="about" className="min-h-screen p-8 bg-gray-50">
      <h2 className="text-3xl font-bold mb-4">{data?.ru?.title || "О нас"}</h2>
      <p>{data?.ru?.description || "Описание команды/разработчика."}</p>
    </section>
  );
};

export default AboutSection;
