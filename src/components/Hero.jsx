import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger, SplitText);

const Hero = () => {
  const videoRef = useRef(null);

  useGSAP(() => {


    const split = SplitText.create('#hero h1', {type:'chars'});
    const splitLines = SplitText.create('.content p', {type:'lines'});

    gsap.from(split.chars,{
        y:100,
        ease:'power1.out',
        duration:0.5,
        stagger:0.08,
    })
    gsap.from(splitLines.lines,{
        y:100,
        ease:'power1.out',
        duration:0.5,
        stagger:0.08,
    })
    const video = videoRef.current;
    if (!video) return;

    const onLoaded = () => {

      gsap.set(video, { currentTime: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "+=2000",
          scrub: true,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
        },
      });


      tl.to(video, {
        currentTime: video.duration,
        ease: "none",
      },0);

      tl.to('.left-leaf',{
        y:-100,
        duration:1,
        ease:'none'
      },0)
      tl.to('.right-leaf',{
        y:100,
        duration:1,
        ease:'none'
      },0)

      ScrollTrigger.refresh();
    };

    video.addEventListener("loadedmetadata", onLoaded);

    return () => {
      video.removeEventListener("loadedmetadata", onLoaded);
    };
  }, []);

  return (
    <>

      <section id="hero" className="relative w-full h-screen overflow-hidden noisy">
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover brightness-75 z-[-1]"
          muted
          playsInline
          preload="auto"
          poster="images/video-poster.jpg"
        >
          <source src="videos/output.mp4" type="video/mp4" />
        </video>

<h1 className="text-10xl font-bold text-slate-200 z-[-30]">
  MOCKTAIL
</h1>


        <img
          src="images/cocktail-left-leaf.png"
          alt="left-leaf"
          className="left-leaf absolute bottom-[-100px] md:bottom-[-100px] lg:bottom-[-100px] left-[-100px] z-50"
        />
        <img
          src="images/cocktail-right-leaf.png"
          alt="right-leaf"
          className="right-leaf absolute right-[-50px] translate-x-20 z-50"
        />
<div className="body">
  <div className="content flex flex-col relative bottom-10 w-full h-full">
    <p className="z-10 text-xl text-white text-left absolute left-0 bottom-30">
      Cool.Crisp.Classic
    </p>
    <p className="text-left absolute left-0 bottom-0 ">
      Sip the Spirit<br/> of Summer
    </p>

    <div className="absolute right-0 bottom-28 w-full block">

      <p className="text-white text-right max-w-xs block">
        Every cocktail on our menu is a blend of premium ingredients, creative
        flair, and timeless recipes — designed to delight your senses.
      </p>
    </div>

  </div>
</div>


      </section>

      {/* NEXT SECTION */}
      <section className="h-screen bg-black flex items-center justify-center">
        <h2 className="text-4xl font-bold text-white">
          Next Section Content
        </h2>
      </section>
    </>
  );
};

export default Hero;
