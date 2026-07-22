"use client"

import Image from "next/image";
import HeroSection from "./components/HeroSection";
import FeedSection from "./components/FeedSection";
import SWRProvider from "@/providers/SWRProvider";
import FeaturesHighlight from "./components/highlights/FeaturesHighlight";
import Footer from "./components/footer/Footer";

export default function Home() {
  return (
    <div>
        <HeroSection></HeroSection>
        <FeedSection></FeedSection>
        <FeaturesHighlight></FeaturesHighlight>
        <Footer></Footer>
    </div>
  );
}
