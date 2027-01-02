import { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";

function App() {
  const [showContent, setShowContent] = useState(false);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 1.2,
      ease: "power4.inOut",
      transformOrigin: "50% 50%",
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 1.2,
      delay: -1,
      ease: "expo.inOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          document.querySelector(".svg")?.remove();
          setShowContent(true);
          this.kill();
        }
      },
    });
  });

  useGSAP(() => {
    if (!showContent) return;

    gsap.to(".main", {
      scale: 1,
      rotate: 0,
      duration: 1.2,
      ease: "expo.inOut",
    });

    gsap.to(".sky, .bg", {
      scale: 1,
      rotate: 0,
      duration: 1.2,
      ease: "expo.inOut",
    });

    gsap.to(".character", {
      scale: 1.15,
      x: "-50%",
      bottom: "-10%",
      rotate: 0,
      duration: 1.2,
      ease: "expo.inOut",
    });

    gsap.to(".text", {
      scale: 1,
      rotate: 0,
      duration: 1.2,
      ease: "expo.inOut",
    });

    const main = document.querySelector(".main");

    const handleMouseMove = (e) => {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 25;

      gsap.to(".main .text", { x: `${xMove * 0.4}%` });
      gsap.to(".sky", { x: xMove });
      gsap.to(".bg", { x: xMove * 1.3 });
    };

    main?.addEventListener("mousemove", handleMouseMove);

    return () => main?.removeEventListener("mousemove", handleMouseMove);
  }, [showContent]);

  return (
    <>
      <div className="svg fixed inset-0 z-[100] flex h-screen w-full items-center justify-center overflow-hidden bg-black">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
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
        <div className="main w-full rotate-[-10deg] scale-[1.4]">
          <div className="landing relative h-screen w-full overflow-hidden bg-black">
            <div className="navbar absolute left-0 top-0 z-10 flex w-full items-center justify-between px-8 py-6 md:px-10 md:py-8">
              <div className="logo flex items-center gap-5 md:gap-7">
                <div className="lines flex flex-col gap-[5px]">
                  <div className="line h-1.5 w-12 bg-white md:w-15"></div>
                  <div className="line h-1.5 w-8 bg-white"></div>
                  <div className="line h-1.5 w-5 bg-white"></div>
                </div>
                <h3 className="text-3xl leading-none text-white md:text-4xl">
                  Rockstar
                </h3>
              </div>
            </div>

            <div className="imagesdiv relative h-screen w-full overflow-hidden">
              <img
                className="sky absolute left-0 top-0 h-full w-full scale-[1.4] rotate-[-20deg] object-cover"
                src="./sky.png"
                alt=""
              />

              <img
                className="bg absolute left-0 top-0 h-full w-full scale-[1.6] rotate-[-3deg] object-cover"
                src="./bg.png"
                alt=""
              />

              <div className="text absolute left-1/2 top-[16%] flex -translate-x-1/2 flex-col gap-1 text-white md:top-[12%]">
                <h1 className="ml-[-5rem] text-[10rem] leading-[0.9] md:ml-[-9rem] md:text-[7rem]">
                  grand
                </h1>
                <h1 className="ml-12 text-[10rem] leading-[0.9] md:ml-20 md:text-[7rem]">
                  theft
                </h1>
                <h1 className="ml-[-5rem] text-[10rem] leading-[0.9] md:ml-[-9rem] md:text-[7rem]">
                  auto
                </h1>
              </div>

              <img
                className="character absolute bottom-[-150%] left-1/2 z-[5] max-w-[480px] translate-x-1/2 scale-[1.1] rotate-[-20deg] "
                src="./girlbg.png"
                alt=""
              />
            </div>

            <div className="btmbar absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent px-8 py-8 text-white md:px-10 md:py-10">
              <div className="flex items-center gap-3">
                <i className="ri-arrow-down-line text-3xl md:text-4xl"></i>
                <h3 className="text-lg md:text-xl">Scroll Down</h3>
              </div>

              <img
                className="absolute left-1/2 top-1/2 h-10 -translate-x-1/2 -translate-y-1/2 md:h-[55px] z-[10]"
                src="./ps5.png"
                alt=""
              />
            </div>
          </div>

          <div className="flex min-h-screen w-full items-center justify-center bg-black px-8 py-10 md:px-12">
            <div className="cntnr flex h-[85%] w-full items-center text-white">
              <div className="limg relative h-full w-1/2">
                <img
                  className="absolute left-1/2 top-1/2 w-[90%] -translate-x-1/2 -translate-y-1/2 scale-110 object-contain"
                  src="./imag.png"
                  alt=""
                />
              </div>

              <div className="rg w-1/2 px-6 py-8 md:px-10">
                <h1 className="text-5xl leading-tight md:text-6xl">
                  Still Running,
                </h1>
                <h1 className="text-5xl leading-tight md:text-6xl">
                  Not Hunting
                </h1>

                <p className="mt-6 text-base md:text-lg">
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  Distinctio possimus, asperiores nam, omnis inventore nesciunt
                  a architecto eveniet saepe, ducimus necessitatibus at
                  voluptate.
                </p>

                <p className="mt-3 text-base md:text-lg">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. At
                  eius illum fugit eligendi nesciunt quia similique velit
                  excepturi soluta tenetur illo repellat consectetur laborum
                  eveniet eaque, dicta, hic quisquam?
                </p>

                <p className="mt-6 text-base md:text-lg">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. At
                  eius illum fugit eligendi nesciunt quia similique velit
                  excepturi soluta tenetur illo repellat consectetur laborum
                  eveniet eaque.
                </p>

                <button className="mt-7 bg-yellow-500 px-8 py-5 text-2xl text-black md:text-3xl">
                  Download Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
