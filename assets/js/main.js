/* ====== MENÚ ======*/ 

const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close'),
      menuOverlay = document.getElementById('menu-overlay'),
      navLinks = document.querySelectorAll('.nav__link'); // Asegúrate de que tus links tengan esta clase

/* Mostrar menú */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu');
        menuOverlay.classList.add('active');
    });
}

/* Ocultar menú */
const closeMenu = () => {
    navMenu.classList.remove('show-menu');
    menuOverlay.classList.remove('active');
}

if(navClose){
    navClose.addEventListener('click', closeMenu);
}

if(menuOverlay){
    menuOverlay.addEventListener('click', closeMenu);
}

/* Cerrar al hacer clic en cualquier link del menú */
navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')

const linkAction = () =>{
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== CHANGE BACKGROUND HEADER ===============*/

const bgHeader = () =>{
    const header = document.getElementById('header')
    // Add a class if the bottom offset is greater than 50 of the viewport
    this.scrollY >= 50 ? header.classList.add('bg-header') 
                       : header.classList.remove('bg-header')
}
window.addEventListener('scroll', bgHeader)
bgHeader()

/*============ SWIPER SERVICES ====================*/
document.addEventListener('DOMContentLoaded', () => {
    const swiperServices = new Swiper('.services__swiper', {
        loop: true,
        grabCursor: true,
        spaceBetween: 24,
        slidesPerView: 'auto',
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });
});

/*============ SCRIPT PARA ABRIR/CERRAR MODAL ====================*/


  const modal = document.getElementById('contactModal');
  const openBtn = document.querySelector('.contact__modal-btn');
  const closeBtn = document.getElementById('modalClose');

  openBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
  });

  closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });

/*=============== MODAL MAP ===============*/
const mapModal = document.getElementById('mapModal');
const mapOpenBtn = document.getElementById('openMapModal');
const mapCloseBtn = document.getElementById('closeMapModal');

mapOpenBtn.addEventListener('click', () => {
  mapModal.style.display = 'flex'; // o 'block', según tu preferencia
});

mapCloseBtn.addEventListener('click', () => {
  mapModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target === mapModal) {
    mapModal.style.display = 'none';
  }
});



/*=============== SHOW SCROLL UP ===============*/ 

const scrollUp = () =>{
	const scrollUp = document.getElementById('scroll-up')
    // When the scroll is higher than 350 viewport height, add the show-scroll class to the a tag with the scrollup class
	this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
						: scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

scrollUp()

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/ 

const sections = document.querySelectorAll('section[id]')
    
const scrollActive = () =>{
  	const scrollDown = window.scrollY

	sections.forEach(current =>{
		const sectionHeight = current.offsetHeight,
			  sectionTop = current.offsetTop - 58,
			  sectionId = current.getAttribute('id'),
			  sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')

		if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight){
			sectionsClass.classList.add('active-link')
		}else{
			sectionsClass.classList.remove('active-link')
		}                                                    
	})
}
window.addEventListener('scroll', scrollActive)


/*=============== CARRUSEL ===============*/ 
const swiper = new Swiper('.mySwiper', {
  slidesPerView: 5,
  spaceBetween: 40,
  loop: true,
  autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
    breakpoints: {
      320: {
        slidesPerView: 2,
        spaceBetween: 20,
        },
        640: {
          slidesPerView: 3,
          spaceBetween: 30,
          },
          1024: {
            slidesPerView: 5,
            spaceBetween: 40,
            },
            },
            });
            
/*=============== SCROLL REVEAL ANIMATION ===============*/ 

const sr = ScrollReveal({
  origin: 'top',
  distance: '100px',
  duration: 2500,
  delay: 400,
  //reset: true,//animation repeat
})

sr.reveal('.home__content, .services__data, .services__swiper, .footer__container, .faq')
sr.reveal('.home__images', {origin: 'bottom', delay:1000})
sr.reveal('.about__images, .contact__img', {origin: 'left'})
sr.reveal('.about__data, .contact__data', {origin: 'right'})
sr.reveal('.projects__card', {interval: 100})
sr.reveal('.home__title',   { origin: 'top',    distance: '50px', delay: 300 });
sr.reveal('.home__description', { origin: 'opacity', delay: 500 });
sr.reveal('.home__buttons', { origin: 'bottom', delay: 700 });

window.addEventListener("scroll", function () {
  const logo = document.getElementById("logo");
  const header = document.getElementById("header");

  if (window.scrollY > 50) {
    // Cambia logo al hacer scroll
    logo.src = "assets/img/mexell_logo_color.png";
  } else {
    // Vuelve al logo original
    logo.src = "assets/img/mexell_logo_white.png";
  }
});