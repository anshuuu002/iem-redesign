/* ==========================================================================
   IEM Kolkata Website Redesign - Interactive Core JS (v2)
   Author: Antigravity AI
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  /* --------------------------------------------------------------------------
     1. Header Scroll Shrink Effect
     -------------------------------------------------------------------------- */
  const header = document.getElementById('mainHeader');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* --------------------------------------------------------------------------
     2. Hero Image Slider Auto-rotation
     -------------------------------------------------------------------------- */
  const slides = document.querySelectorAll('.hero-slide');
  let currentSlide = 0;
  const slideInterval = 5000; // 5 seconds

  function nextSlide() {
    if (slides.length === 0) return;
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  }

  if (slides.length > 0) {
    setInterval(nextSlide, slideInterval);
  }

  /* --------------------------------------------------------------------------
     3. Scroll-Linked Statistics Counter Animation
     -------------------------------------------------------------------------- */
  const counters = document.querySelectorAll('.counter-num');
  
  const animateCounters = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      let count = 0;
      const duration = 2000; // 2 seconds
      const stepTime = Math.max(Math.floor(duration / target), 15);
      
      const updateCount = () => {
        const increment = Math.ceil(target / (duration / stepTime));
        if (count < target) {
          count += increment;
          if (count > target) count = target;
          
          // Custom Formatter based on target metric
          if (target === 325) {
            // CGPA NAAC Score (3.25)
            counter.innerHTML = `${(count / 100).toFixed(2)}<span>/4</span>`;
          } else if (target === 30) {
            // Placement Years
            counter.innerHTML = `${count}<span>+ Yrs</span>`;
          } else if (target === 3) {
            // NIRF State Rank
            counter.innerHTML = `${count}<span>rd</span>`;
          } else {
            counter.innerHTML = count;
          }
          
          setTimeout(updateCount, stepTime);
        }
      };
      
      updateCount();
    });
  };

  // Trigger when elements enter viewport
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const whyIemSection = document.getElementById('why-iem');
  if (whyIemSection) {
    counterObserver.observe(whyIemSection);
  }

  /* --------------------------------------------------------------------------
     4. Interactive IEM Welcome Hub Sidebar Tabs
     -------------------------------------------------------------------------- */
  const hubTabBtns = document.querySelectorAll('.hub-tab-btn');
  const hubPanes = document.querySelectorAll('.hub-pane');

  hubTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Deactivate all buttons & panes
      hubTabBtns.forEach(b => b.classList.remove('active'));
      hubPanes.forEach(p => p.classList.remove('active'));

      // Activate clicked
      btn.classList.add('active');
      const targetPaneId = btn.getAttribute('data-hub-tab');
      const targetPane = document.getElementById(targetPaneId);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });

  /* --------------------------------------------------------------------------
     5. Course Explorer Category Filtering
     -------------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const courseCards = document.querySelectorAll('.course-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all and add to clicked
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');

      courseCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hide');
          card.classList.add('show');
        } else {
          card.classList.remove('show');
          card.classList.add('hide');
        }
      });
    });
  });

  // Link Mega-Menu dropdown clicks directly to filtering
  const dropdownItems = document.querySelectorAll('.dropdown-item');
  dropdownItems.forEach(item => {
    item.addEventListener('click', (e) => {
      const filterVal = item.getAttribute('data-filter');
      const targetFilterBtn = document.querySelector(`.filter-btn[data-filter="${filterVal}"]`);
      if (targetFilterBtn) {
        targetFilterBtn.click();
      }
    });
  });

  /* --------------------------------------------------------------------------
     6. News & Events Tab Navigation
     -------------------------------------------------------------------------- */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const tabId = btn.getAttribute('data-tab');
      document.getElementById(tabId).classList.add('active');
    });
  });

  /* --------------------------------------------------------------------------
     7. Testimonial Alumni Slider
     -------------------------------------------------------------------------- */
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.dot');
  let currentTestimonial = 0;
  const testimonialInterval = 7000; // 7 seconds

  function showTestimonial(index) {
    if (testimonialSlides.length === 0) return;
    testimonialSlides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    testimonialSlides[index].classList.add('active');
    dots[index].classList.add('active');
    currentTestimonial = index;
  }

  // Dot clicks
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const slideIndex = parseInt(dot.getAttribute('data-slide'));
      showTestimonial(slideIndex);
    });
  });

  // Auto sliding testimonials
  let testimonialTimer = setInterval(() => {
    if (testimonialSlides.length === 0) return;
    let nextIndex = (currentTestimonial + 1) % testimonialSlides.length;
    showTestimonial(nextIndex);
  }, testimonialInterval);

  // Pause timer on user interaction
  const testimonialsWidget = document.querySelector('.testimonials-widget');
  if (testimonialsWidget) {
    testimonialsWidget.addEventListener('mouseenter', () => clearInterval(testimonialTimer));
    testimonialsWidget.addEventListener('mouseleave', () => {
      testimonialTimer = setInterval(() => {
        let nextIndex = (currentTestimonial + 1) % testimonialSlides.length;
        showTestimonial(nextIndex);
      }, testimonialInterval);
    });
  }

  /* --------------------------------------------------------------------------
     8. Mobile Sidebar Drawer Logic
     -------------------------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const drawerClose = document.getElementById('drawerClose');
  const drawerLinks = document.querySelectorAll('.mobile-nav-link');

  const openDrawer = () => {
    mobileDrawer.classList.add('open');
    drawerOverlay.classList.add('open');
  };

  const closeDrawer = () => {
    mobileDrawer.classList.remove('open');
    drawerOverlay.classList.remove('open');
  };

  if (menuToggle) menuToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);
  drawerLinks.forEach(link => link.addEventListener('click', closeDrawer));

  /* --------------------------------------------------------------------------
     9. AI Academic Tutor Chat Window & Dialogue Responses
     -------------------------------------------------------------------------- */
  const aiDockBtn = document.getElementById('aiDockBtn');
  const aiChatWindow = document.getElementById('aiChatWindow');
  const chatCloseBtn = document.getElementById('chatCloseBtn');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatMessages = document.getElementById('chatMessages');

  // Toggle Chat
  if (aiDockBtn) {
    aiDockBtn.addEventListener('click', () => {
      aiChatWindow.classList.toggle('open');
    });
  }

  if (chatCloseBtn) {
    chatCloseBtn.addEventListener('click', () => {
      aiChatWindow.classList.remove('open');
    });
  }

  // Chat message submit handler
  if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const messageText = chatInput.value.trim();
      if (!messageText) return;

      // Append User message
      appendChatMessage(messageText, 'user');
      chatInput.value = '';

      // Simulate Bot response
      simulateBotResponse(messageText);
    });
  }

  // Append messaging nodes
  function appendChatMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('chat-message', sender);
    msgDiv.textContent = text;
    chatMessages.appendChild(msgDiv);
    
    // Auto-scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Pre-coded academic responses (Updated with real details)
  function simulateBotResponse(userMsg) {
    const query = userMsg.toLowerCase();
    let responseText = "Thank you for reaching out. For admissions help, please email admissions@iem.edu.in, or call our Ashram Office desk at 8010700500.";

    // Bot Typing placeholder
    const typingDiv = document.createElement('div');
    typingDiv.classList.add('chat-message', 'bot');
    typingDiv.textContent = 'Typing...';
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    if (query.includes('office') || query.includes('address') || query.includes('location') || query.includes('where') || query.includes('admission')) {
      responseText = "IEM's sole authorized admission offices are: \n1. Ashram Campus: Ashram Building, 1st Floor, GN-34/2, Sector-V, Salt Lake, Kolkata 700091. (Helpline: 8010700500)\n2. New Town Campus: Plot No. III-B/5, Main Arterial Road, Action Area III, New Town, Kolkata 700160. (Helpline: 8069795500)";
    } else if (query.includes('placement') || query.includes('job') || query.includes('package') || query.includes('recruit') || query.includes('salary')) {
      responseText = "IEM holds a 30-year legacy of 100% placements. In our 2021 distribution stats: 3 students secured 6 concurrent job offers, 10 got 5 offers, 63 got 4 offers, 152 got 3 offers, and 290 got 2 offers. Key recruiters include Adobe, Amazon, PwC, SAP, Lexmark, and Airtel.";
    } else if (query.includes('mou') || query.includes('collab') || query.includes('harvard') || query.includes('columbia') || query.includes('foreign') || query.includes('partner')) {
      responseText = "IEM has active MOUs with Harvard Business School for study material delivery, Columbia University USA, Iwate Prefectural University Japan, ESC Rennes France, Brunel University London, and the University of British Columbia Canada.";
    } else if (query.includes('startup') || query.includes('entrepreneur') || query.includes('make in india') || query.includes('iedc') || query.includes('drivers4me')) {
      responseText = "IEM aligns with the 'Make in India' initiative, incubating 82+ active startups (68 in pipeline) in the IEM-IEDC Innovation Lab with seed money. Notable incubations include Drivers4Me (launched by 5 CSE graduates), Zero Dollar Security, and Internbazr.";
    } else if (query.includes('scholars') || query.includes('scholarship') || query.includes('ieee') || query.includes('arjab')) {
      responseText = "Yes, we support merit-based scholarships and student research. For instance, our ECE researcher Arjab Sengupta won the prestigious $3,000 USD IEEE Antennas and Propagation Society Scholarship in 2026, selected among only 30 students worldwide.";
    } else if (query.includes('course') || query.includes('cse') || query.includes('it') || query.includes('ece') || query.includes('engineering') || query.includes('program')) {
      responseText = "We offer NBA accredited B.Tech and M.Tech streams in CSE, CSE (AI&ML), CSE (IoT & Cyber Security with Blockchain), CSBS, IT, ECE, EEE, EE, and ME. We also host BBA, MBA, BCA, and MCA programs.";
    } else if (query.includes('benefit') || query.includes('hostel') || query.includes('mediclaim') || query.includes('vaccin') || query.includes('canteen')) {
      responseText = "Student benefits include separate hostels, student bus transit, AC canteens, periodic health checkups, free immunization services, and a comprehensive ₹50,000 Mediclaim Policy for every student.";
    }

    // Delay simulated typing response
    setTimeout(() => {
      typingDiv.remove();
      appendChatMessage(responseText, 'bot');
    }, 1000);
  }

  // Expose suggestion handler to window scope for click binds
  window.sendSuggestedMessage = (messageText) => {
    appendChatMessage(messageText, 'user');
    simulateBotResponse(messageText);
  };

  /* --------------------------------------------------------------------------
     10. LMS Portal Drawer Modal Show/Hide
     -------------------------------------------------------------------------- */
  const lmsDockBtn = document.getElementById('lmsDockBtn');
  const lmsModal = document.getElementById('lmsModal');
  const lmsCloseBtn = document.getElementById('lmsCloseBtn');

  const openLmsModal = () => {
    lmsModal.classList.add('open');
  };

  const closeLmsModal = () => {
    lmsModal.classList.remove('open');
  };

  if (lmsDockBtn) lmsDockBtn.addEventListener('click', openLmsModal);
  if (lmsCloseBtn) lmsCloseBtn.addEventListener('click', closeLmsModal);
  if (lmsModal) {
    lmsModal.addEventListener('click', (e) => {
      if (e.target === lmsModal) {
        closeLmsModal();
      }
    });
  }
  
  // Expose close handler for inline form bindings
  window.closeLmsModal = closeLmsModal;

  /* --------------------------------------------------------------------------
     11. Scroll Reveal Animation Trigger
     -------------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('section, .why-card, .course-card, .bento-card, .collab-card');
  
  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;
    revealElements.forEach(el => {
      const elTop = el.getBoundingClientRect().top;
      if (elTop < triggerBottom) {
        el.classList.add('reveal');
        el.classList.add('active');
      }
    });
  };

  // Add initial reveal styles to target nodes
  revealElements.forEach(el => {
    el.classList.add('reveal');
  });

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();
});
