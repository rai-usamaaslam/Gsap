
window.addEventListener('wheel', function (dets) {

  if (dets.deltaY > 0) {

    gsap.to('.marque', {
      x: '-200%',
      duration: 3,
      repeat: -1,
      ease: 'none',
      overwrite: 'auto'
    });

    gsap.to('.marque img', {
      rotate: 180,
      duration: 0.5,
      overwrite: 'auto'
    });

  } else {

    gsap.to('.marque', {
      x: '0%',
      duration: 3,
      repeat: -1,
      ease: 'none',
      overwrite: 'auto'
    });

    gsap.to('.marque img', {
      rotate: 0,
      duration: 0.5,
      overwrite: 'auto'
    });

  }

});
