function page1Animation(){
  var tl=gsap.timeline();
tl.from('nav h1, nav h4 , nav button',{
  y:-40,
  delay:0.15,
  opacity:0,
  duration:0.7,
   stagger:0.15, 
})

tl.from('.center-part1 h1',{
  x:-200,
  opacity:0,
  duration:0.4,
})
tl.from('.center-part1 p',{
  x:-100,
  opacity:0,
  duration:0.4,
})
tl.from('.center-part1 button',{
  x:-300,
  opacity:0,
  duration:0.4,
})

tl.from('.center-part2 img',{
  
  opacity:0,
  duration:0.5,
},'-=0.3')// for delay in timeline
tl.from('.section1-bottom img',{
  opacity:0,
  y:30,
  stagger:0.15,
  duration:0.6,
})
};
function page2Animation(){
  
const tl2=gsap.timeline({
  scrollTrigger: {
    trigger: '.section2',
    scroller: 'body',
    start: 'top 70%',
    end: 'top 20%',
    scrub: 1
}

})
tl2.from('.services',{
  opacity:0,
  y:30,
  duration:0.5,
})
tl2.from('.elem.line1.left',{
  opacity:0,
  x:-300,
  duration:1
},'anim')
tl2.from('.elem.line1.right',{
  opacity:0,
  x:300,
  duration:1
},'anim')
tl2.from('.elem.line2.left',{
  opacity:0,
  x:-300,
  duration:1
},'anim2')
tl2.from('.elem.line2.right',{
  opacity:0,
  x:300,
  duration:1
},'anim2')
}
page1Animation();
page2Animation();
