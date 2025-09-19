// ===============================
// 1. Fecha automática en el footer
// ===============================
document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('year').textContent = new Date().getFullYear();


  // ===============================
// 2. Typed.js (texto animado en hero)
// ===============================
/*new Typed('#typed', {
  strings: ['', 'Diseñador UI/UX', 'Freelancer'],
  typeSpeed: 60,
  backSpeed: 35,
  loop: true
});*/



  // ===============================
  // 3. AOS (animaciones on scroll)
  // ===============================
  if (window.AOS) {
    AOS.init({
      duration: 800,
      once: true,
      mirror: false
    });
  }

  // ===============================
  // 4. WOW.js (animaciones extra)
  // ===============================
  if (window.WOW) {
    new WOW().init();
  }

  // ===============================
  // 5. Owl Carousel (testimonios)
  // ===============================
  if (window.jQuery && jQuery().owlCarousel) {
    $('.testimonials-carousel').owlCarousel({
      items: 1,
      loop: true,
      autoplay: true,
      autoplayTimeout: 5000,
      autoplayHoverPause: true,
      dots: true,
      smartSpeed: 700
    });
  }

  // ===============================
  // 6. Isotope (filtros portafolio)
  // ===============================
  var grid = document.querySelector('.portfolio-grid');
  if (grid && window.Isotope) {
    var iso = new Isotope(grid, {
      itemSelector: '.grid-item',
      layoutMode: 'masonry',
      percentPosition: true,
      masonry: {
        columnWidth: '.grid-item'
      }
    });

    // Filtros con botones
    var buttons = document.querySelectorAll('[data-filter]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var filter = btn.getAttribute('data-filter');
        iso.arrange({ filter: filter });
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }

  // ===============================
  // 7. Animación barras de progreso
  // ===============================
  function animateProgressBars() {
    var bars = document.querySelectorAll('.progress-bar');
    bars.forEach(function (bar) {
      var target = bar.getAttribute('data-progress') || bar.style.width.replace('%', '');
      setTimeout(function () { bar.style.width = target + '%'; }, 300);
    });
  }

  if (window.AOS) {
    document.addEventListener('aos:in', ({ detail }) => {
      if (detail && detail.classList && detail.classList.contains('skill')) {
        animateProgressBars();
      }
    });
    animateProgressBars();
  } else {
    animateProgressBars();
  }

  // ===============================
  // 8. Scroll suave en links internos
  // ===============================
  document.querySelectorAll('a.nav-link[href^="#"], a.btn[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        var navCollapse = document.querySelector('.navbar-collapse');
        if (navCollapse && navCollapse.classList.contains('show')) {
          new bootstrap.Collapse(navCollapse).toggle();
        }
      }
    });
  });

  // ===============================
  // 9. Validación de formulario
  // ===============================
  var forms = document.querySelectorAll('.needs-validation');
  Array.prototype.slice.call(forms).forEach(function (form) {
    form.addEventListener('submit', function (evt) {
      if (!form.checkValidity()) {
        evt.preventDefault();
        evt.stopPropagation();
      } else {
        evt.preventDefault();
        alert('Gracias.');
        form.reset();
      }
      form.classList.add('was-validated');
    }, false);
  });
});
