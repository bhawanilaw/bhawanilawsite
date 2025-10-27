$(document).ready(function($) {

	"use strict";

	var loader = function() {
		
		setTimeout(function() { 
			if($('#pb_loader').length > 0) {
				$('#pb_loader').removeClass('show');
			}
		}, 700);
	};
	loader();

	// scroll
	var scrollWindow = function() {
		$(window).scroll(function(){
			var $w = $(this),
					st = $w.scrollTop(),
					navbar = $('.pb_navbar'),
					sd = $('.js-scroll-wrap');

			if (st > 150) {
				if ( !navbar.hasClass('scrolled') ) {
					navbar.addClass('scrolled');	
				}
			} 
			if (st < 150) {
				if ( navbar.hasClass('scrolled') ) {
					navbar.removeClass('scrolled sleep');
				}
			} 
			if ( st > 350 ) {
				if ( !navbar.hasClass('awake') ) {
					navbar.addClass('awake');	
				}
				
				if(sd.length > 0) {
					sd.addClass('sleep');
				}
			}
			if ( st < 350 ) {
				if ( navbar.hasClass('awake') ) {
					navbar.removeClass('awake');
					navbar.addClass('sleep');
				}
				if(sd.length > 0) {
					sd.removeClass('sleep');
				}
			}
		});
	};
	scrollWindow();
	
	// slick sliders
	var slickSliders = function() {
		$('.single-item').slick({
			slidesToShow: 1,
		  slidesToScroll: 1,
		  dots: true,
		  infinite: true,
		  autoplay: false,
	  	autoplaySpeed: 2000,
	  	nextArrow: '<span class="next"><i class="ion-ios-arrow-right"></i></span>',
	  	prevArrow: '<span class="prev"><i class="ion-ios-arrow-left"></i></span>',
	  	arrows: true,
	  	draggable: false,
	  	adaptiveHeight: true
		});

		$('.single-item-no-arrow').slick({
			slidesToShow: 1,
		  slidesToScroll: 1,
		  dots: true,
		  infinite: true,
		  autoplay: true,
	  	autoplaySpeed: 2000,
	  	nextArrow: '<span class="next"><i class="ion-ios-arrow-right"></i></span>',
	  	prevArrow: '<span class="prev"><i class="ion-ios-arrow-left"></i></span>',
	  	arrows: false,
	  	draggable: false
		});

		$('.multiple-items').slick({
		  slidesToShow: 3,
		  slidesToScroll: 1,
		  dots: true,
		  infinite: true,
		  
		  autoplay: true,
	  	autoplaySpeed: 2000,

		  arrows: true,
		  nextArrow: '<span class="next"><i class="ion-ios-arrow-right"></i></span>',
	  	prevArrow: '<span class="prev"><i class="ion-ios-arrow-left"></i></span>',
	  	draggable: false,
	  	responsive: [
		    {
		      breakpoint: 1125,
		      settings: {
		        slidesToShow: 2,
		        slidesToScroll: 1,
		        infinite: true,
		        dots: true
		      }
		    },
		    {
		      breakpoint: 900,
		      settings: {
		        slidesToShow: 2,
		        slidesToScroll: 2
		      }
		    },
		    {
		      breakpoint: 580,
		      settings: {
		        slidesToShow: 1,
		        slidesToScroll: 1
		      }
		    }
		  ]
		});

		$('.js-pb_slider_content').slick({
		  slidesToShow: 1,
		  slidesToScroll: 1,
		  arrows: false,
		  fade: true,
		  asNavFor: '.js-pb_slider_nav',
		  adaptiveHeight: false
		});
		$('.js-pb_slider_nav').slick({
		  slidesToShow: 3,
		  slidesToScroll: 1,
		  asNavFor: '.js-pb_slider_content',
		  dots: false,
		  centerMode: true,
		  centerPadding: "0px",
		  focusOnSelect: true,
		  arrows: false
		});

		$('.js-pb_slider_content2').slick({
		  slidesToShow: 1,
		  slidesToScroll: 1,
		  arrows: false,
		  fade: true,
		  asNavFor: '.js-pb_slider_nav2',
		  adaptiveHeight: false
		});
		$('.js-pb_slider_nav2').slick({
		  slidesToShow: 3,
		  slidesToScroll: 1,
		  asNavFor: '.js-pb_slider_content2',
		  dots: false,
		  centerMode: true,
		  centerPadding: "0px",
		  focusOnSelect: true,
		  arrows: false
		});
	};
	slickSliders();

	// navigation
	var OnePageNav = function() {
		$(".smoothscroll[href^='#'], #probootstrap-navbar ul li a[href^='#']").on('click', function(e) {
		 	e.preventDefault();
		 	var hash = this.hash,
		 			navToggler = $('.navbar-toggler');
		 	$('html, body').animate({

		    scrollTop: $(hash).offset().top
		  }, 700, 'easeInOutExpo', function(){
		    window.location.hash = hash;
		  });

		  if ( navToggler.is(':visible') ) {
		  	navToggler.click();
		  }
		});
		$('body').on('activate.bs.scrollspy', function () {
		  console.log('nice');
		})
	};
	OnePageNav();

	var offCanvasNav = function() {
		var toggleNav = $('.js-pb_nav-toggle'),
				offcanvasNav = $('.js-pb_offcanvas-nav_v1');
		if( toggleNav.length > 0 ) {
			toggleNav.click(function(e){
				$(this).toggleClass('active');
				offcanvasNav.addClass('active');
				e.preventDefault();
			});
		}
		offcanvasNav.click(function(e){
			if (offcanvasNav.hasClass('active')) {
				offcanvasNav.removeClass('active');
				toggleNav.removeClass('active');
			}
			e.preventDefault();
		})
	};
	offCanvasNav();

	var ytpPlayer = function() {
		if ($('.ytp_player').length > 0) { 
			$('.ytp_player').mb_YTPlayer();	
		}
	}
	ytpPlayer();


	


});

// ===== Expertise: fade-up once (also on first load if visible) =====
(function () {
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  
	const section = document.getElementById('section-expertise');
	if (!section) return;
  
	const title  = section.querySelector('.expertise-title');
	const groups = section.querySelectorAll('.expertise-group');
  
	// 1) mark elements for reveal (initial state)
	if (title) title.classList.add('reveal');
	groups.forEach(group => {
	  group.classList.add('reveal');
	  group.querySelectorAll('.expertise-list li').forEach((li, i) => {
		li.classList.add('reveal-item');
		li.style.setProperty('--reveal-delay', `${i * 70}ms`);
	  });
	});
  
	const els = section.querySelectorAll('.reveal, .reveal-item');
  
	// 2) Observer: reveal once when entering view
	const io = ('IntersectionObserver' in window)
	  ? new IntersectionObserver((entries, observer) => {
		  entries.forEach(entry => {
			if (!entry.isIntersecting) return;
			// ensure transition: add 'in-view' on the next frame
			requestAnimationFrame(() => {
			  entry.target.classList.add('in-view');
			  observer.unobserve(entry.target);  // run once
			});
		  });
		}, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' })
	  : null;
  
	if (io) els.forEach(el => io.observe(el));
  
	// 3) First-load pass: animate anything already visible immediately
	function initialReveal() {
	  els.forEach(el => {
		const r = el.getBoundingClientRect();
		const vh = window.innerHeight || document.documentElement.clientHeight;
		if (r.top < vh * 0.9 && r.bottom > 0) {
		  requestAnimationFrame(() => el.classList.add('in-view'));
		  if (io) io.unobserve(el);
		}
	  });
	}
  
	// run after layout settles so transitions actually fire
	if (document.readyState === 'loading') {
	  document.addEventListener('DOMContentLoaded', () => requestAnimationFrame(initialReveal));
	} else {
	  requestAnimationFrame(initialReveal);
	}
	window.addEventListener('load', () => setTimeout(initialReveal, 50));
  })();

  // Fade-Up Scroll Animation 
document.addEventListener("DOMContentLoaded", function () {
	const fadeEls = document.querySelectorAll(".fade-up");
  
	// Intersection Observer configuration
	const options = {
	  threshold: 0.2, // triggers when 20% of element is visible
	};
  
	const observer = new IntersectionObserver(function (entries, observer) {
	  entries.forEach(entry => {
		if (entry.isIntersecting) {
		  entry.target.classList.add("show");
		  observer.unobserve(entry.target); // triggers only once
		}
	  });
	}, options);
  
	fadeEls.forEach(el => {
	  observer.observe(el);
	});
  });

  // === About Page Fade-Up on Load ===
document.addEventListener("DOMContentLoaded", function () {
	const pageFade = document.querySelector(".page-fade-up");
	if (pageFade) {
	  setTimeout(() => {
		pageFade.classList.add("show");
	  }, 200); // small delay for a smooth start
	}
  });
  
  
//   Sending email
function sendMail(){
	const templateParams = {
		name: document.querySelector("#name").value,
		email: document.querySelector("#email").value,
		subject: document.querySelector("#subject").value,
		message: document.querySelector("#message").value,
	};

	emailjs.send('service_pfxv47p', 'template_3i7u15t', templateParams).then(() => {
		alert("Message sent successfully!");
	})
	.catch((error) => {
		console.log("Error sending email:", error);
		alert("Failed to send message. Please try again later.");
	});
}


  
  