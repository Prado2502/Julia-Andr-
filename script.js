// Wedding website JavaScript enhancements
(function() {
  'use strict';

  // Utility functions
  const utils = {
    // Smooth scroll to element
    scrollToElement: (element, offset = 0) => {
      const elementTop = element.offsetTop - offset;
      window.scrollTo({
        top: elementTop,
        behavior: 'smooth'
      });
    },

    // Debounce function for performance
    debounce: (func, wait) => {
      let timeout;
      return function executedFunction(...args) {
        const later = () => {
          clearTimeout(timeout);
          func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
      };
    },

    // Format number with leading zeros
    formatNumber: (num) => num.toString().padStart(2, '0'),

    // Check if element is in viewport
    isInViewport: (element) => {
      const rect = element.getBoundingClientRect();
      return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
      );
    }
  };

  // Countdown timer
  const countdown = {
    init() {
      this.targetDate = new Date('2026-08-09T15:00:00-03:00');
      this.elements = {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes')
      };
      
      if (Object.values(this.elements).some(el => !el)) return;
      
      this.update();
      setInterval(() => this.update(), 60000); // Update every minute
    },

    update() {
      const now = new Date();
      const difference = this.targetDate - now;

      if (difference <= 0) {
        this.elements.days.textContent = '00';
        this.elements.hours.textContent = '00';
        this.elements.minutes.textContent = '00';
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

      this.elements.days.textContent = utils.formatNumber(days);
      this.elements.hours.textContent = utils.formatNumber(hours);
      this.elements.minutes.textContent = utils.formatNumber(minutes);
    }
  };

  // Navigation functionality
  const navigation = {
    init() {
      this.nav = document.querySelector('.navigation');
      this.links = document.querySelectorAll('.navigation__link');
      this.sections = document.querySelectorAll('.section');
      
      if (!this.nav) return;
      
      this.bindEvents();
      this.handleScroll();
    },

    bindEvents() {
      // Smooth scroll for navigation links
      this.links.forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const targetId = link.getAttribute('href').substring(1);
          const targetSection = document.getElementById(targetId);
          
          if (targetSection) {
            utils.scrollToElement(targetSection, 80);
          }
        });
      });

      // Update active link on scroll
      window.addEventListener('scroll', utils.deounce(() => {
        this.handleScroll();
      }, 100));
    },

    handleScroll() {
      const scrollPosition = window.scrollY + 100;
      
      this.sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          this.links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
              link.classList.add('active');
            }
          });
        }
      });
    }
  };

  // Form validation and submission
  const formHandler = {
    init() {
      this.form = document.getElementById('rsvp-form');
      if (!this.form) return;
      
      this.fields = {
        nome: {
          element: document.getElementById('nome'),
          error: document.querySelector('#nome + .form__error'),
          validate: (value) => value.trim().length >= 2 ? null : 'Por favor, informe seu nome completo'
        },
        email: {
          element: document.getElementById('email'),
          error: document.querySelector('#email + .form__error'),
          validate: (value) => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(value) ? null : 'Por favor, informe um e-mail válido';
          }
        },
        presenca: {
          element: document.getElementById('presenca'),
          error: document.querySelector('#presenca + .form__error'),
          validate: (value) => value ? null : 'Por favor, confirme sua presença'
        }
      };
      
      this.submitButton = this.form.querySelector('.form__submit');
      this.successMessage = document.getElementById('form-success');
      
      this.bindEvents();
    },

    bindEvents() {
      // Real-time validation
      Object.keys(this.fields).forEach(fieldName => {
        const field = this.fields[fieldName];
        field.element.addEventListener('blur', () => this.validateField(fieldName));
        field.element.addEventListener('input', () => this.clearError(fieldName));
      });

      // Form submission
      this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    },

    validateField(fieldName) {
      const field = this.fields[fieldName];
      const error = field.validate(field.element.value);
      
      if (error) {
        this.showError(fieldName, error);
        return false;
      } else {
        this.clearError(fieldName);
        return true;
      }
    },

    showError(fieldName, message) {
      const field = this.fields[fieldName];
      field.error.textContent = message;
      field.element.classList.add('error');
    },

    clearError(fieldName) {
      const field = this.fields[fieldName];
      field.error.textContent = '';
      field.element.classList.remove('error');
    },

    validateForm() {
      let isValid = true;
      
      Object.keys(this.fields).forEach(fieldName => {
        if (!this.validateField(fieldName)) {
          isValid = false;
        }
      });
      
      return isValid;
    },

    async handleSubmit(e) {
      e.preventDefault();
      
      if (!this.validateForm()) {
        return;
      }

      // Show loading state
      this.setLoadingState(true);

      try {
        // Simulate form submission (replace with actual submission)
        await this.submitForm();
        this.showSuccess();
      } catch (error) {
        this.showErrorMessage('Erro ao enviar formulário. Por favor, tente novamente.');
      } finally {
        this.setLoadingState(false);
      }
    },

    async submitForm() {
      // In a real implementation, this would send the form data
      // For now, we'll simulate a delay
      return new Promise((resolve) => {
        setTimeout(resolve, 2000);
      });
    },

    setLoadingState(loading) {
      const buttonText = this.submitButton.querySelector('.form__submit-text');
      const loadingText = this.submitButton.querySelector('.form__submit-loading');
      
      if (loading) {
        buttonText.style.display = 'none';
        loadingText.style.display = 'inline';
        this.submitButton.disabled = true;
      } else {
        buttonText.style.display = 'inline';
        loadingText.style.display = 'none';
        this.submitButton.disabled = false;
      }
    },

    showSuccess() {
      this.form.style.display = 'none';
      this.successMessage.style.display = 'block';
      
      // Scroll to success message
      utils.scrollToElement(this.successMessage, 100);
    },

    showErrorMessage(message) {
      alert(message); // Replace with better error handling
    }
  };

  // Gallery functionality
  const gallery = {
    init() {
      this.gallery = document.getElementById('gallery');
      this.moreButton = document.getElementById('gallery-more');
      
      if (!this.gallery || !this.moreButton) return;
      
      this.bindEvents();
    },

    bindEvents() {
      this.moreButton.addEventListener('click', () => this.loadMoreImages());
      
      // Add click handlers for images
      const images = this.gallery.querySelectorAll('.gallery__image');
      images.forEach(img => {
        img.addEventListener('click', () => this.openLightbox(img));
      });
    },

    loadMoreImages() {
      // Simulate loading more images
      this.moreButton.textContent = 'Carregando...';
      this.moreButton.disabled = true;
      
      setTimeout(() => {
        const newImages = [
          {
            src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=500&fit=crop',
            alt: 'Mais momentos especiais',
            caption: 'Novas memórias'
          },
          {
            src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&h=500&fit=crop',
            alt: 'Celebrando o amor',
            caption: 'Amor verdadeiro'
          }
        ];
        
        newImages.forEach(image => {
          const figure = document.createElement('figure');
          figure.className = 'gallery__item';
          figure.innerHTML = `
            <img src="${image.src}" alt="${image.alt}" class="gallery__image" loading="lazy">
            <figcaption class="gallery__caption">${image.caption}</figcaption>
          `;
          
          this.gallery.appendChild(figure);
          
          // Add click handler
          figure.querySelector('.gallery__image').addEventListener('click', (e) => {
            this.openLightbox(e.target);
          });
        });
        
        this.moreButton.textContent = 'Ver Mais Fotos';
        this.moreButton.disabled = false;
      }, 1000);
    },

    openLightbox(img) {
      // Simple lightbox implementation
      const lightbox = document.createElement('div');
      lightbox.className = 'lightbox';
      lightbox.innerHTML = `
        <div class="lightbox__content">
          <img src="${img.src}" alt="${img.alt}" class="lightbox__image">
          <button class="lightbox__close" aria-label="Fechar">&times;</button>
        </div>
      `;
      
      document.body.appendChild(lightbox);
      
      // Close lightbox
      const closeLightbox = () => {
        lightbox.remove();
      };
      
      lightbox.addEventListener('click', closeLightbox);
      lightbox.querySelector('.lightbox__close').addEventListener('click', closeLightbox);
      
      // Close on escape key
      const handleEscape = (e) => {
        if (e.key === 'Escape') {
          closeLightbox();
          document.removeEventListener('keydown', handleEscape);
        }
      };
      
      document.addEventListener('keydown', handleEscape);
    }
  };

  // Intersection Observer for animations
  const animations = {
    init() {
      if (!window.IntersectionObserver) return;
      
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });
      
      // Observe sections for animations
      document.querySelectorAll('.section').forEach(section => {
        this.observer.observe(section);
      });
    }
  };

  // Theme toggle (optional)
  const themeToggle = {
    init() {
      this.createToggle();
      this.loadTheme();
    },

    createToggle() {
      const toggle = document.createElement('button');
      toggle.className = 'theme-toggle';
      toggle.innerHTML = '🌓';
      toggle.setAttribute('aria-label', 'Alternar tema');
      toggle.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--color-primary);
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 1.5rem;
        cursor: pointer;
        z-index: 1000;
        box-shadow: var(--shadow-md);
        transition: all var(--transition-normal);
      `;
      
      toggle.addEventListener('click', () => this.toggleTheme());
      document.body.appendChild(toggle);
    },

    toggleTheme() {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    },

    loadTheme() {
      const savedTheme = localStorage.getItem('theme') || 
                        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      
      document.documentElement.setAttribute('data-theme', savedTheme);
    }
  };

  // Initialize all modules
  document.addEventListener('DOMContentLoaded', () => {
    countdown.init();
    navigation.init();
    formHandler.init();
    gallery.init();
    animations.init();
    themeToggle.init();
  });

  // Service Worker registration (for PWA functionality)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then(registration => console.log('SW registered'))
        .catch(registrationError => console.log('SW registration failed'));
    });
  }

  // Add CSS for lightbox
  const lightboxCSS = `
    .lightbox {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      cursor: pointer;
    }
    
    .lightbox__content {
      position: relative;
      max-width: 90%;
      max-height: 90%;
    }
    
    .lightbox__image {
      width: 100%;
      height: auto;
      border-radius: var(--radius-lg);
    }
    
    .lightbox__close {
      position: absolute;
      top: -40px;
      right: 0;
      background: none;
      border: none;
      color: white;
      font-size: 2rem;
      cursor: pointer;
    }
  `;
  
  const style = document.createElement('style');
  style.textContent = lightboxCSS;
  document.head.appendChild(style);

})();
