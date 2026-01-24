var TrandingSlider = new Swiper('.tranding-slider', {
  effect: 'coverflow',
  grabCursor: true,
  centeredSlides: true,
  loop: true,
  autoplay:{
    delay:2000,
    clickable:true,
  },
  
  slidesPerView: 'auto',
  coverflowEffect: {
    rotate: 0,
    stretch: 0,
    depth: 100,
    modifier: 2.5,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  }
});
async function fetchVegetableRates() {
  try {
      const response = await fetch('YOUR_API_ENDPOINT');
      const data = await response.json();
      return data; // Ensure the API returns an array of objects like { name, rate }
  } catch (error) {
      console.error("Error fetching vegetable rates:", error);
      return [];
  }
}
