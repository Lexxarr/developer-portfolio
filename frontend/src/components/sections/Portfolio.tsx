import React from "react";

const PortfolioSection = ({ data }: any) => {
  return (
    <section id="portfolio" className="min-h-screen p-8 bg-white">
      <h2 className="text-3xl font-bold mb-6">{data?.ru?.title || "Портфолио"}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {(data?.ru?.items || []).map((item: any, idx: number) => (
          <div key={idx} className="border p-4 shadow-sm">
            <h3 className="font-bold">{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PortfolioSection;
