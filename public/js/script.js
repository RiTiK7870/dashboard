//-------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  function init() {
    const menuOpenButton = document.querySelector("#menu-open-button");
    const menuCloseButton = document.querySelector("#menu-close-button");

    if (menuOpenButton && menuCloseButton) {
      menuOpenButton.addEventListener('click', () => {
        document.body.classList.toggle("show-mobile-menu");
      });
      menuCloseButton.addEventListener("click", () => menuOpenButton.click());
    } else {
      // Try again in 100ms if elements not found
      setTimeout(init, 100);
    }
  }

  init();
  //--------------------------------------------------

  let slideIndex = 3;
  showSlides(slideIndex);

  function plusSlides(n) {
    showSlides(slideIndex += n);
  }

  function currentSlide(n) {
    showSlides(slideIndex = n);
  }

  function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("scroll-image-container");
    if (n > slides.length) { slideIndex = 3 }
    if (n < 3) { slideIndex = slides.length }
    for (i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
    }
  }
  //-----------------------------------------

  /*document.querySelector(".open-button1").addEventListener("click", function(){
      document.body.classList.add("active-model");
  });
  const modelBoxLuisa = document.querySelector('#model-box-luisa');
  const modelBoxJens = document.querySelector('#model-box-jens');
  
  const openModelBoxLuisa = document.querySelector('.open-button1');
  const openModelBoxJens = document.querySelector('.open-button2');
  
  openModelBoxLuisa.addEventListener('click', ()=> {
    modelBoxLuisa.show();
  })
  openModelBoxJens.addEventListener('click', ()=>{
      modelBoxLuisa.show();
  })*/

  function openModal() {
    document.getElementById("myModal").classList.add("active");
    document.getElementById("overlay").classList.add("active");
  }

  function closeModal() {
    document.getElementById("myModal").classList.remove("active");
    document.getElementById("overlay").classList.remove("active");
  }
  //------------------------------------------------
  function openBox() {
    document.getElementById("myBox").classList.add("active");
    document.getElementById("overlay").classList.add("active");
  }
  window.openBox = openBox;
  function closeBox() {
    document.getElementById("myBox").classList.remove("active");
    document.getElementById("overlay").classList.remove("active");
  }
  window.closeBox = closeBox;
  //------------------------------------------------------------------------------
  const heroSliders = document.querySelectorAll('.hero-slider');
  const doted = document.querySelectorAll('.dot');
  const nextButtons = document.querySelectorAll('.slider-icon');

  let currentSlideIndex = 0;

  // Show only the current .hero-slider
  function showSlide(index) {
    // Hide all sliders and deactivate doted
    heroSliders.forEach(slide => slide.classList.remove('active'));
    doted.forEach(dot => dot.classList.remove('active'));

    // Show current slide and activate dot
    if (heroSliders[index]) {
      heroSliders[index].classList.add('active');
      doted[index].classList.add('active');
    }
  }


  // Next button handler
  function showNextSlide() {
    currentSlideIndex = (currentSlideIndex + 1) % heroSliders.length;
    showSlide(currentSlideIndex);
  }

  // Dot click handler
  function currentSlide(index) {
    if (index >= 0 && index < heroSliders.length) {
      currentSlideIndex = index;
      showSlide(currentSlideIndex);
    }
  }

  // Attach click event to all next buttons (in case there are multiple)
  nextButtons.forEach(button => {
    button.addEventListener('click', showNextSlide);
  });

  // Initialize
  showSlide(currentSlideIndex);
  //-------------------------------------------------
  //---------------------------------------------------------
  const slider = document.getElementById('sliderImage');
  if (!slider) {
    console.error('No element with ID "sliderImage" found.');
    return;
  }

  const images = slider.getElementsByTagName('img');
  const dots = document.querySelectorAll('.dot-dot');

  const imageWidth = 352; // Match your CSS
  const imageGap = 32;    // Match your CSS `gap`
  const totalImageWidth = imageWidth + imageGap;

  let currentIndex = 0;
  const visibleCount = 4;
  const totalSlides = 9;

  function updateSlider() {
    const shift = currentIndex * totalImageWidth;
    slider.style.transform = `translateX(-${shift}px)`;

    // Update dots
    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[currentIndex]) {
      dots[currentIndex].classList.add('active');
    }
  }

  function nextSlide() {
    if (currentIndex < totalSlides - visibleCount) {
      currentIndex++;
      updateSlider();
    }
  }

  function prevSlide() {
    if (currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  }

  function goToSlide(index) {
    if (index >= 0 && index <= totalSlides - visibleCount) {
      currentIndex = index;
      updateSlider();
    }
  }

  // Event Listeners
  const nextBtn = document.querySelector('.next');
  const prevBtn = document.querySelector('.prev');

  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);

  // Optional: Dot navigation
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => goToSlide(index));
  });

  // Init
  updateSlider();

});
