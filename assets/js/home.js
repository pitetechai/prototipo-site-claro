    // CARROSSEL DO HERO
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let currentSlide = 0;
    let autoSlideInterval;

    // Slides 2 a 6 trazem a imagem em data-bg: só carregam quando vão aparecer (o próximo é pré-carregado).
    function ensureBg(slide) {
      if (slide && slide.dataset.bg) {
        slide.style.backgroundImage = "url('" + slide.dataset.bg + "')";
        delete slide.dataset.bg;
      }
    }

    function showSlide(index) {
      slides.forEach(slide => slide.classList.remove('active'));
      dots.forEach(dot => dot.classList.remove('active'));

      currentSlide = (index + slides.length) % slides.length;
      ensureBg(slides[currentSlide]);
      ensureBg(slides[(currentSlide + 1) % slides.length]);
      slides[currentSlide].classList.add('active');
      dots[currentSlide].classList.add('active');
    }

    function nextSlide() { showSlide(currentSlide + 1); }
    function prevSlide() { showSlide(currentSlide - 1); }

    nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
    prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });

    dots.forEach(dot => {
      dot.addEventListener('click', (e) => {
        const index = parseInt(e.target.getAttribute('data-index'));
        showSlide(index);
        resetAutoSlide();
      });
    });

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function startAutoSlide() { if (!reduceMotion) autoSlideInterval = setInterval(nextSlide, 5000); }
    function stopAutoSlide() { clearInterval(autoSlideInterval); }
    function resetAutoSlide() { stopAutoSlide(); startAutoSlide(); }
    const hero = document.getElementById('inicio');
    hero.addEventListener('mouseenter', stopAutoSlide);
    hero.addEventListener('mouseleave', resetAutoSlide);
    hero.addEventListener('focusin', stopAutoSlide);
    hero.addEventListener('focusout', resetAutoSlide);
    startAutoSlide();
