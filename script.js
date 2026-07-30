(() => {
  const shell = document.querySelector('#app-shell');
  const segments = document.querySelectorAll('.segment');
  const tabs = document.querySelectorAll('.library-tabs button');

  segments.forEach((button) => {
    button.addEventListener('click', () => {
      segments.forEach((item) => item.classList.remove('is-active'));
      button.classList.add('is-active');
    });
  });

  tabs.forEach((button) => {
    button.addEventListener('click', () => {
      tabs.forEach((item) => item.classList.remove('is-active'));
      button.classList.add('is-active');
    });
  });

  const supportsFinePointer = window.matchMedia('(pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (shell && supportsFinePointer && !reducedMotion && window.innerWidth > 980) {
    let rafId = null;

    const update = (event) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;
        const translateX = x * 7;
        const translateY = y * 5;
        const rotateY = -1.2 + x * 0.7;
        const rotateX = y * -0.45;

        shell.style.transform = `perspective(1800px) rotateZ(-3.7deg) rotateY(${rotateY}deg) rotateX(${rotateX}deg) translate3d(${translateX}px, ${translateY}px, 0)`;
      });
    };

    window.addEventListener('mousemove', update, { passive: true });
    window.addEventListener('mouseleave', () => {
      shell.style.transform = 'perspective(1800px) rotateZ(-3.7deg) rotateY(-1.2deg) translate3d(0,0,0)';
    });
  }
})();
