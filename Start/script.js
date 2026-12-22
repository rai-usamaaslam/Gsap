var tl = gsap.timeline();

//timeline is used to create a sequence of animations that can be controlled as a single unit. It allows you to chain multiple animations together and control their timing, order, and other properties.

tl.to("#box1", {
  x: 1000, // moving the box to the right by 1000 pixels
  duration: 3, // duration of the animation in seconds
  delay: 1, // delay before starting the animation

  rotate: 360, // rotating the box 360 degrees
  repeat: -1, // repeating the animation indefinitely
  yoyo: true, // making the animation reverse back and forth

  scale: 0.5, // scaling the box down to half its size
  borderRadius: "50%", // making the box circular
  backgroundColor: "red", // changing the background color to red
});
tl.from("#box2", {
  x: 1000, 
  duration: 1.5, 
  rotate: 360, 
  scale: -0.5, 
  borderRadius: "50%", 
  backgroundColor: "royalblue", 
});
tl.to("#box3", {
  x: 1000, 
  duration: 3, 

  scale: 0.5, 
  borderRadius: "50%", 
  backgroundColor: "gold", 
});

gsap.from("h1", {
  opacity: 0, // starting from fully transparent
  y: 50, // starting from 50 pixels above its final position
  duration: 2, // duration of the animation in seconds
  delay: 0.5, // delay before starting the animation
  stagger: 1, // staggered delay between each element
});
