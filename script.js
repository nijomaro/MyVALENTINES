// ========================================
// ANIMATED HEARTS BACKGROUND
// ========================================

function createFloatingHearts() {
  const heartsContainer = document.querySelector('.hearts-container');
  const heartSymbols = ['♥', '♡', '❤'];
  
  // Create 15 floating hearts
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    heart.style.cssText = `
      position: absolute;
      left: ${Math.random() * 100}%;
      font-size: ${Math.random() * 30 + 20}px;
      color: rgba(255, 77, 109, ${Math.random() * 0.3 + 0.1});
      animation: floatHeart ${Math.random() * 10 + 15}s linear infinite;
      animation-delay: ${Math.random() * 5}s;
      pointer-events: none;
    `;
    heartsContainer.appendChild(heart);
  }
}

// ========================================
// SMOOTH SCROLL FOR NAVIGATION
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// ========================================
// NAVBAR SCROLL EFFECT
// ========================================

let lastScroll = 0;
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    nav.style.padding = '0.8rem 0';
    nav.style.boxShadow = '0 5px 30px rgba(255, 77, 109, 0.15)';
  } else {
    nav.style.padding = '1.2rem 0';
    nav.style.boxShadow = '0 2px 20px rgba(255, 77, 109, 0.1)';
  }
  
  lastScroll = currentScroll;
});

// ========================================
// PHOTO GALLERY CAROUSEL
// ========================================

class PhotoCarousel {
  constructor() {
    this.track = document.querySelector('.carousel-track');
    this.slides = Array.from(document.querySelectorAll('.photo-slide'));
    this.prevBtn = document.querySelector('.prev-btn');
    this.nextBtn = document.querySelector('.next-btn');
    this.dotsContainer = document.querySelector('.carousel-dots');
    
    this.currentIndex = 0;
    this.slidesToShow = this.getSlidesToShow();
    this.totalSlides = this.slides.length;
    this.maxIndex = Math.max(0, this.totalSlides - this.slidesToShow);
    
    this.init();
  }
  
  getSlidesToShow() {
    if (window.innerWidth <= 640) return 1;
    if (window.innerWidth <= 968) return 2;
    return 3;
  }
  
  init() {
    this.createDots();
    this.updateCarousel();
    this.addEventListeners();
    this.addImageZoom();
  }
  
  createDots() {
    this.dotsContainer.innerHTML = '';
    const dotsCount = this.maxIndex + 1;
    
    for (let i = 0; i < dotsCount; i++) {
      const dot = document.createElement('div');
      dot.className = 'carousel-dot';
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => this.goToSlide(i));
      this.dotsContainer.appendChild(dot);
    }
    
    this.dots = Array.from(this.dotsContainer.querySelectorAll('.carousel-dot'));
  }
  
  updateCarousel() {
    if (this.slides.length === 0) return;
    
    const slideWidth = this.slides[0].offsetWidth;
    const gap = window.innerWidth <= 640 ? 24 : window.innerWidth <= 968 ? 32 : 40;
    const offset = -(this.currentIndex * (slideWidth + gap));
    
    this.track.style.transform = `translateX(${offset}px)`;
    
    // Update dots
    this.dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === this.currentIndex);
    });
    
    // Update button states
    this.prevBtn.style.opacity = this.currentIndex === 0 ? '0.5' : '1';
    this.prevBtn.style.cursor = this.currentIndex === 0 ? 'not-allowed' : 'pointer';
    this.prevBtn.disabled = this.currentIndex === 0;
    this.nextBtn.style.opacity = this.currentIndex >= this.maxIndex ? '0.5' : '1';
    this.nextBtn.style.cursor = this.currentIndex >= this.maxIndex ? 'not-allowed' : 'pointer';
    this.nextBtn.disabled = this.currentIndex >= this.maxIndex;
  }
  
  goToSlide(index) {
    if (index < 0 || index > this.maxIndex) return;
    this.currentIndex = index;
    this.updateCarousel();
  }
  
  nextSlide() {
    if (this.currentIndex < this.maxIndex) {
      this.currentIndex++;
      this.updateCarousel();
    }
  }
  
  prevSlide() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.updateCarousel();
    }
  }
  
  addImageZoom() {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const modalClose = document.getElementById('modalClose');
    const modalPrev = document.getElementById('modalPrev');
    const modalNext = document.getElementById('modalNext');
    
    let currentZoomIndex = 0;
    
    // Add click event to all photo cards
    this.slides.forEach((slide, index) => {
      const card = slide.querySelector('.photo-card');
      const img = slide.querySelector('img');
      const caption = slide.querySelector('.photo-caption p');
      
      card.addEventListener('click', (e) => {
        // Don't trigger if clicking buttons
        if (e.target.closest('.carousel-btn')) return;
        
        currentZoomIndex = index;
        modalImage.src = img.src;
        modalImage.alt = img.alt;
        modalCaption.textContent = caption ? caption.textContent : '';
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });
    
    // Close modal
    const closeModal = () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    };
    
    modalClose.addEventListener('click', closeModal);
    
    // Close on background click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
    
    // Close on ESC key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
    
    // Navigate to previous image
    modalPrev.addEventListener('click', () => {
      currentZoomIndex = (currentZoomIndex - 1 + this.totalSlides) % this.totalSlides;
      const slide = this.slides[currentZoomIndex];
      const img = slide.querySelector('img');
      const caption = slide.querySelector('.photo-caption p');
      
      modalImage.src = img.src;
      modalImage.alt = img.alt;
      modalCaption.textContent = caption ? caption.textContent : '';
    });
    
    // Navigate to next image
    modalNext.addEventListener('click', () => {
      currentZoomIndex = (currentZoomIndex + 1) % this.totalSlides;
      const slide = this.slides[currentZoomIndex];
      const img = slide.querySelector('img');
      const caption = slide.querySelector('.photo-caption p');
      
      modalImage.src = img.src;
      modalImage.alt = img.alt;
      modalCaption.textContent = caption ? caption.textContent : '';
    });
    
    // Keyboard navigation in modal
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('active')) return;
      
      if (e.key === 'ArrowLeft') {
        modalPrev.click();
      } else if (e.key === 'ArrowRight') {
        modalNext.click();
      }
    });
  }
  
  addEventListeners() {
    this.nextBtn.addEventListener('click', () => this.nextSlide());
    this.prevBtn.addEventListener('click', () => this.prevSlide());
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      const modal = document.getElementById('imageModal');
      if (modal && modal.classList.contains('active')) return; // Don't interfere with modal navigation
      
      if (e.key === 'ArrowLeft') this.prevSlide();
      if (e.key === 'ArrowRight') this.nextSlide();
    });
    
    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    
    this.track.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    });
    
    this.track.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      this.handleSwipe();
    });
    
    const handleSwipe = () => {
      if (touchStartX - touchEndX > 50) {
        this.nextSlide();
      }
      if (touchEndX - touchStartX > 50) {
        this.prevSlide();
      }
    };
    
    this.handleSwipe = handleSwipe;
    
    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const newSlidesToShow = this.getSlidesToShow();
        if (newSlidesToShow !== this.slidesToShow) {
          this.slidesToShow = newSlidesToShow;
          this.maxIndex = Math.max(0, this.totalSlides - this.slidesToShow);
          this.currentIndex = Math.min(this.currentIndex, this.maxIndex);
          this.createDots();
          this.updateCarousel();
        }
      }, 250);
    });
  }
}

// ========================================
// MESSAGES CAROUSEL
// ========================================

class MessagesCarousel {
  constructor() {
    this.track = document.getElementById('messagesTrack');
    this.dotsContainer = document.getElementById('messageDots');
    this.slides = Array.from(this.track.querySelectorAll('.message-slide'));
    this.currentIndex = 0;
    this.autoPlayInterval = null;
    
    this.init();
  }
  
  init() {
    this.createDots();
    this.updateCarousel();
    this.startAutoPlay();
  }
  
  createDots() {
    this.dotsContainer.innerHTML = '';
    
    this.slides.forEach((_, index) => {
      const dot = document.createElement('div');
      dot.className = 'message-dot';
      if (index === 0) dot.classList.add('active');
      dot.addEventListener('click', () => {
        this.goToSlide(index);
        this.resetAutoPlay();
      });
      this.dotsContainer.appendChild(dot);
    });
    
    this.dots = Array.from(this.dotsContainer.querySelectorAll('.message-dot'));
  }
  
  updateCarousel() {
    const offset = -this.currentIndex * 100;
    this.track.style.transform = `translateX(${offset}%)`;
    
    this.dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === this.currentIndex);
    });
  }
  
  goToSlide(index) {
    this.currentIndex = index;
    this.updateCarousel();
  }
  
  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.slides.length;
    this.updateCarousel();
  }
  
  startAutoPlay() {
    this.autoPlayInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }
  
  resetAutoPlay() {
    clearInterval(this.autoPlayInterval);
    this.startAutoPlay();
  }
}

// ========================================
// SCROLL ANIMATIONS
// ========================================

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
  const animateElements = document.querySelectorAll(
    '.profile, .gallery-section, .messages-carousel, .projects, .love-letter'
  );
  
  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
  });
});

// ========================================
// PROJECT CARDS HOVER EFFECT
// ========================================

document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.zIndex = '10';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.zIndex = '1';
  });
});

// ========================================
// SMOOTH PARALLAX REMOVED (Fixed Scroll)
// ========================================

// Parallax effect removed to fix scroll behavior

// ========================================
// CURSOR EFFECT (OPTIONAL)
// ========================================

function createCursorEffect() {
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.style.cssText = `
    width: 20px;
    height: 20px;
    border: 2px solid var(--primary);
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.2s ease, opacity 0.3s ease;
    opacity: 0;
  `;
  document.body.appendChild(cursor);
  
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.opacity = '1';
  });
  
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });
  
  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.1;
    cursorY += (mouseY - cursorY) * 0.1;
    
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    
    requestAnimationFrame(animateCursor);
  }
  
  animateCursor();
  
  // Scale cursor on hover over interactive elements
  document.querySelectorAll('a, button, .project-card, .photo-card').forEach(element => {
    element.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(2)';
      cursor.style.backgroundColor = 'rgba(255, 77, 109, 0.2)';
    });
    
    element.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      cursor.style.backgroundColor = 'transparent';
    });
  });
}

// ========================================
// HEARTBEAT ANIMATION ON LOVE LETTER
// ========================================

const letterContainer = document.querySelector('.letter-container');
if (letterContainer) {
  letterContainer.addEventListener('mouseenter', function() {
    const stamp = this.querySelector('.stamp');
    stamp.style.animation = 'heartbeat 1s ease infinite';
  });
  
  letterContainer.addEventListener('mouseleave', function() {
    const stamp = this.querySelector('.stamp');
    stamp.style.animation = 'none';
  });
}

// ========================================
// INITIALIZE EVERYTHING
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  // Create floating hearts background
  createFloatingHearts();
  
  // Initialize photo carousel
  const photoCarousel = new PhotoCarousel();
  
  // Initialize messages carousel
  const messagesCarousel = new MessagesCarousel();
  
  // Create custom cursor (optional, can be commented out)
  // createCursorEffect();
  
  // Add loading animation complete
  document.body.style.opacity = '0';
  setTimeout(() => {
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '1';
  }, 100);
});

// ========================================
// EASTER EGG: KONAMI CODE
// ========================================

let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
  konamiCode.push(e.key);
  konamiCode = konamiCode.slice(-konamiSequence.length);
  
  if (konamiCode.join('') === konamiSequence.join('')) {
    triggerHeartExplosion();
  }
});

function triggerHeartExplosion() {
  const heartsContainer = document.querySelector('.hearts-container');
  
  for (let i = 0; i < 50; i++) {
    const heart = document.createElement('div');
    heart.textContent = '♥';
    heart.style.cssText = `
      position: fixed;
      left: 50%;
      top: 50%;
      font-size: ${Math.random() * 40 + 20}px;
      color: rgba(255, 77, 109, ${Math.random() * 0.8 + 0.2});
      pointer-events: none;
      z-index: 9999;
      animation: explodeHeart ${Math.random() * 2 + 1}s ease-out forwards;
    `;
    
    const angle = (Math.PI * 2 * i) / 50;
    const velocity = Math.random() * 300 + 200;
    const tx = Math.cos(angle) * velocity;
    const ty = Math.sin(angle) * velocity;
    
    heart.style.setProperty('--tx', tx + 'px');
    heart.style.setProperty('--ty', ty + 'px');
    
    document.body.appendChild(heart);
    
    setTimeout(() => heart.remove(), 2000);
  }
  
  // Add CSS for explosion animation
  if (!document.getElementById('explosion-styles')) {
    const style = document.createElement('style');
    style.id = 'explosion-styles';
    style.textContent = `
      @keyframes explodeHeart {
        0% {
          transform: translate(-50%, -50%) scale(0);
          opacity: 1;
        }
        100% {
          transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }
  
  console.log('💖 Heart explosion activated! Happy Valentine\'s Day! 💖');
}

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================

// Debounce function for resize events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Log when page is fully loaded
window.addEventListener('load', () => {
  console.log('💝 Valentine Portfolio loaded successfully! 💝');
  console.log('Try the Konami Code for a surprise! ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA');
});