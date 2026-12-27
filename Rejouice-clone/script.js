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


