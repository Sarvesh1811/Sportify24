import React from "react";
import Header from "../components/header/header";
import { Section } from "../components/section/section";
import { Article } from "../components/article/article";
import { Hero } from "../components/hero/hero";
import { Facilities } from "../components/Facilities/facilties";
import { Pricing } from "../components/Pricing/Pricing";
import { Feed } from "../components/Feed/feed";
import { Trial } from "../components/Trial/trial";
import { Gallery } from "../components/Gallery/gallery";
import { Contact } from "../components/Contact/contact";
import { Footer } from "../components/Footer/footer";

const page = () => {
  return (
    <div>
      <Header />

      <Section />


      <Article/>

      <Hero/>

      <Facilities/>

      
       <Pricing/>

       <Feed/>

       <Trial/>

       <Gallery/>

       <Contact/>

       <Footer/>

      
    </div>
  );
};

export default page;
