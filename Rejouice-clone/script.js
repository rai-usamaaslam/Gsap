gsap.registerPlugin(ScrollTrigger);

function cursorEffect() {
  const cursor = document.querySelector("#cursor");
  const page1Content = document.querySelector("#page1-content");

  page1Content.addEventListener("mousemove", function (dets) {
    gsap.to(cursor, {
      y: dets.clientY,
      x: dets.clientX,
      ease: "power3.out",
    });
  });
  page1Content.addEventListener("mouseenter", function (dets) {
    gsap.to(cursor, {
      scale: 1,
      opacity: 1,
    });
  });
  page1Content.addEventListener("mouseleave", function (dets) {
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
    stagger:0.2,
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
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
}

swipper();
