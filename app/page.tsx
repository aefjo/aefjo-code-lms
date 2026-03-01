'use client'; 

import Image from "next/image";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import Footer from "./_components/Footer";
import ExploreMore from "./_components/ExploreMore";
import InviteFriend from "./_components/InviteFriend";
import About from "./_components/About";

export default function Home() {
  return (
    <div className="relative w-full">
      <Header/>
      <Hero/>
      <About/>

      <ExploreMore/>
      <InviteFriend/>
      <Footer/>
    </div>
  );
}
