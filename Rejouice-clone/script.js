gsap.registerPlugin(ScrollTrigger);

function cursorEffect() {
  const cursor = document.querySelector("#cursor");
  const page1Content = document.querySelector("#page1-content");

  page1Content.addEventListener("mousemove", function (dets) {
    const rect = page1Content.getBoundingClientRect();

    gsap.to(cursor, {
      x: dets.clientX - rect.left,
      y: dets.clientY - rect.top,
      duration: 0.3,
      ease: "power3.out",
    });
  });

  page1Content.addEventListener("mouseenter", function () {
    gsap.to(cursor, {
      scale: 1,
      opacity: 1,
    });
  });

  page1Content.addEventListener("mouseleave", function () {
    gsap.to(cursor, {
      scale: 0,
      opacity: 0,
    });
  });
}

cursorEffect();

function page2Animation() {
  gsap.to(".elem h1", {
    y: 60,
    stagger: 0.2,
    duration: 0.75,
    scrollTrigger: {
      trigger: "#page2",
      scroller: "body",
      start: "top 60%",
      end: "top 20%",
      scrub: 2,
    },
  });
}

page2Animation();

function swipper() {
  var swiper = new Swiper(".mySwiper", {
    slidesPerView: "auto",
    spaceBetween: 15,
    loop: true,
    autoplay: {
      delay: 2500,
      disableOnInteraction: true,
    },
  });
}

swipper();

const tl = gsap.timeline();

tl.from("#loader h3", {
  x: 40,
  duration: 1,
  stagger: 0.1,
});

tl.to("#loader h3", {
  opacity: 0,
  x: -40,
  duration: 1,
  stagger: 0.1,
});


tl.to("#loader", {
  opacity:0,
  display: "none",
});
tl.from("#page1-content h1 span", {
  y: 100,
  opacity: 0,
  stagger: 0.1,
  duration: 0.5,
  delay: 0.5,
});

