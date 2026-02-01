import React from "react";
import { navLinks } from "../../constants/index.js";
import {useGSAP} from '@gsap/react'
import {gsap} from 'gsap'
import ScrollTrigger from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);
const Navbar = () => {

useGSAP(()=>{
    gsap.to(".navbar", {
        scrollTrigger:{
            trigger:".navbar",
            start:"bottom top",
            end:"top bottom",
            scrub:true
        },
        backgroundColor:'transparent',
        backdropFilter: 'blur(20px)',
    })
})
  return (
    <nav className="flex justify-between items-center px-4 text-white md:px-8  text-xs sm:text-sm md:text-lg navbar ">

      {/* Logo */}
      <p className="font-semibold sm:text-sm md:text-lg lg:text-3xl">Rocks Pour</p>

      {/* Links */}
      <ul className="flex gap-3 sm:gap-5 md:gap-8">
        {navLinks.map((link) => (
          <li key={link.id} className="cursor-pointer">
            {link.title}
          </li>
        ))}
      </ul>

    </nav>
  );
};

export default Navbar;
