function breakTheText(){

  const h1=document.querySelector('h1');

const h1Text=h1.textContent;
const splittedText=h1Text.split('');
var halfValue=Math.floor(splittedText.length/2);
var clutter='';

splittedText.forEach(function(elem,idx){
   if (elem === ' ') {
    clutter += '&nbsp;';// non breaking space
  }
if(idx < halfValue ){
  clutter+=`<span class='a'>${elem}</span>`
}
else{
 clutter+=`<span class='b'>${elem}</span>`
}
  h1.innerHTML=clutter;
})
}

breakTheText();

gsap.from('h1 .a',{
  y:50,
  duration:0.4,
  stagger:0.1,
  ease:'none'
})

gsap.from('h1 .b',{
  y:50,
  duration:0.4,
  stagger:-0.1,
  ease:'none'
})