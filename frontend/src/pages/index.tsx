import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import HomeSection from "../components/sections/Home";
import PortfolioSection from "../components/sections/Portfolio";
import AboutSection from "../components/sections/About";

const HomePage = () => {
  const [content, setContent] = useState<any>({});

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/content`).then(res => {
      setContent(res.data);
    });
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <HomeSection data={content.home} />
        <PortfolioSection data={content.portfolio} />
        <AboutSection data={content.about} />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
