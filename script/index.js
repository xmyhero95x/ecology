const burger = document.querySelector('.burger');
const close = document.querySelectorAll('.close, .close-menu');
burger.addEventListener("click", () => {
  document.querySelector('body').classList.add('open');
  document.querySelector('body').classList.add('lock');
});
close.forEach(el => {
  el.addEventListener("click", () => {
    console.log(el)
    document.querySelector('body').classList.remove('open');
    document.querySelector('body').classList.remove('lock');
  });
})

const linksWithAnchors = document.querySelectorAll('a[href^="#"]');

linksWithAnchors.forEach(link => {
  link.addEventListener('click', scrollToAnchor);
});

function scrollToAnchor(e) {
  e.preventDefault();

  const targetId = this.getAttribute('href').substring(1); 
  const targetElement = document.getElementById(targetId); 

  if (targetElement) {
    targetElement.scrollIntoView({
      behavior: 'smooth' 
    });
  }
}


const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  const cardFront = card.querySelector(".card-inner.card-front");
  const cardBack = card.querySelector(".card-inner.card-back");
  const cardPerspective = card.querySelector(".card-perspective");
  const cardReadMore = card.querySelector(".read__more");

  cardReadMore.addEventListener("click", function () {
    cardFront.classList.toggle("active");
    cardBack.classList.toggle("active");
    cardPerspective.classList.toggle("is-flipped");
  });

  cardBack.addEventListener("click", function () {
    cardFront.classList.toggle("active");
    cardBack.classList.toggle("active");
    cardPerspective.classList.toggle("is-flipped");
  }); 
});

if (document.querySelector('.swiper')) {
  const swiper = new Swiper('.swiper', {
    loop: true,
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    pagination: {
      el: '.swiper-pagination',
      type: 'fraction'
    },
    autoHeight: true,
    slidesPerView: 1,
    spaceBetween: 16,
    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 40
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 40,
        centeredSlides: true,
      }
    }
  });
}





