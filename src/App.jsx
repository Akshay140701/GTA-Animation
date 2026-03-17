import React, { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import 'remixicon/fonts/remixicon.css'

function App() {
  let [showContent, setShowContent] = useState(false);
  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "Power4.easeInOut",
      transformOrigin: "50% 50%",
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "Expo.easeInOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          document.querySelector(".svg").remove();
          setShowContent(true);
          this.kill();
        }
      },
    });
  });

  useGSAP(()=>{

      if(!showContent) return;

      gsap.to(".main", {
        scale: 1,
        rotate: 0,
        duration: 2,
        delay: "-1",
        ease: "Expo.easeInOut",
      });

      gsap.to(".sky", {
        scale: 1.1,
        rotate: 0,
        duration: 2,
        delay: "-.8",
        ease: "Expo.easeInOut",
      });

      gsap.to(".bg", {
        scale: 1.1,
        rotate: 0,
        duration: 2,
        delay: "-.8",
        ease: "Expo.easeInOut",
      });

      gsap.to(".character", {
        scale: 1,
        rotate: 0,
        duration: 2,
        delay: "-.8",
        ease: "Expo.easeInOut",
      });


    const main = document.querySelector(".main");

    main?.addEventListener("mousemove", function(e){
      const xMove = (e.clientX / window.innerWidth - .5) *40;
        gsap.to(".main .text", {
          x: `${xMove * 0.4}%`,
        })

        gsap.to(".sky", {
          x: xMove
        })

        gsap.to(".bg", {
          x: xMove*1.7
        })


    });
  }, [showContent]);


  return (
    <>
      <div
        className="svg flex items-center justify-center fixed top-0 left-0 z-[100] w-full h-screen overflow-hidden bg-[#000] 
    ref={containerRef}"
      >
        <svg
          viewBox="0 0 800 600"
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="white"
                  fontFamily="Arial Black"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>
      {showContent && (
        <div className="main w-full rotate-[-10deg] scale-[1.7]">
          <div className="landing overflow-hidden realtive w-full h-screen bg-black">
            <div className="navbar absolute top-0 left-0 z-[10] w-full py-10 px-10">
              <div className="logo flex gap-5">
                <div className="lines flex flex-col gap-[4px]">
                <div className="line w-10 h-1 bg-white"></div>
                <div className="line w-8 h-1 bg-white"></div>
                  <div className="line w-5 h-1 bg-white"></div>
                </div>
                <h3 className="text-3xl -mt-[11px] leading-non text-white">RockStar</h3>
              </div>
            </div>
          

            <div className="imagesdiv relative overflow-hidden w-full h-screen">
              <img
                className="absolute sky scale-[1.7] rotate-[-20deg] top-0 left-0 w-full h-full object-cover"
                src="./sky.png"
                alt=""
              />
              <img
                className="absolute scale-[1.5] rotate-[-5deg] bg top-0 left-0 w-full h-full object-cover"
                src="./bg.png"
                alt=""
              />
                <div className="text text-white flex flex-col gap-4 absolute top-10 left-1/2 -translate-x-1/2">
            <h1 className="text-[10rem] leading-none -ml-20">grand</h1>
            <h1 className="text-[10rem] leading-none ml-20">theft</h1>
            <h1 className="text-[10rem] leading-none -ml-40">auto VI</h1>
          </div>

              <img
                className="absolute character -bottom-[60%] left-1/2 -translate-x-1/2 scale-[2] rotation-[-10deg]"
                src="./girlbg.png"
                alt=""
              />

            </div>
            <div className="bymbar text-white absolute bottom-0 left-0 w-full py-15 bg-gradient-to-t from-black to-transparent">
              <div className="flex gap-4 items-center">
                <i className="text-3xl ri-arrow-down-line"></i>
                <h3 className="text-xl font-[Helvetica_Now_Display]">Scroll Down</h3>
              </div>
              <img className="absolute h-[45px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
               src="./ps5.png" alt="" />
            </div>
          </div>

          <div className="w-full h-screen px-10 items-center justify-center bg-black p-2">
            <div className="cntnr flex text-white w-full h-auto pb-[10]">
            <div className="limg relative w-1/2 h-full">
              <img className="relative scale-[1.1] -translate-y-30" src="./imag.png" alt="" />
            </div>
            <div className="rg w-[30%] py-30">
              <h1 className="text-6xl">stAy GROUNDED,</h1>
              <h1 className="text-6xl">RUN WILD</h1>

              <p className="mt-10 text-xl font-[Helvetica_Now_Display]">
                GTA VI redefines open-world chaos in Vice City's neon-soaked streets. With cutting-edge AI,
                 dynamic heists, and unprecedented realism, Rockstar's 
                masterpiece blurs the line between game and life.</p>
                <p className="mt-3 text-xl font-[Helvetica_Now_Display]">
                GTA VI is Rockstar's most anticipated release, set in Vice City with modern neon-lit streets.
                 Featuring dual protagonists, enhanced AI, and revolutionary gameplay, it promises unprecedented open-world immersion.
                 The trailer broke records, proving fans' decade-long wait was worth it.</p>
                 <p className="mt-3 text-xl font-[Helvetica_Now_Display]">
                GTA VI is Rockstar's most anticipated release, set in Vice City with modern neon-lit streets.
                 Featuring dual protagonists, enhanced AI, and revolutionary gameplay, it promises unprecedented open-world immersion.
                 The trailer broke records, proving fans' decade-long wait was worth it.</p>

                  <button className="bg-yellow-500 px-10 py-10 text-black mt-10 text-3xl">Download Now</button>
                 
            </div>
            </div>
          
          </div>
        </div>
      )}
    </>
  );
}

export default App;
