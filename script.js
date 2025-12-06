
        // Navigation scroll effect
        const nav = document.querySelector('nav');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });

        // Mobile menu toggle
        const menuToggle = document.getElementById('menuToggle');
        const mobileMenu = document.getElementById('mobileMenu');

        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Services Slider
        const slider = document.getElementById('servicesSlider');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const dotsContainer = document.getElementById('sliderDots');

        let currentSlide = 0;
        let slidesPerView = 3;
        const totalSlides = slider.children.length;

        // Update slides per view based on screen size
        function updateSlidesPerView() {
            if (window.innerWidth <= 768) {
                slidesPerView = 1;
            } else if (window.innerWidth <= 1200) {
                slidesPerView = 2;
            } else {
                slidesPerView = 3;
            }
            updateSlider();
            createDots();
        }

        // Create dots
        function createDots() {
            dotsContainer.innerHTML = '';
            const totalDots = Math.ceil(totalSlides / slidesPerView);
            for (let i = 0; i < totalDots; i++) {
                const dot = document.createElement('button');
                dot.classList.add('slider-dot');
                if (i === Math.floor(currentSlide / slidesPerView)) dot.classList.add('active');
                dot.addEventListener('click', () => {
                    currentSlide = i * slidesPerView;
                    updateSlider();
                });
                dotsContainer.appendChild(dot);
            }
        }

        // Update slider position
        function updateSlider() {
            const maxSlide = totalSlides - slidesPerView;
            if (currentSlide > maxSlide) currentSlide = maxSlide;
            if (currentSlide < 0) currentSlide = 0;

            const cardWidth = slider.children[0].offsetWidth + 32; // including gap
            slider.style.transform = `translateX(-${currentSlide * cardWidth}px)`;

            // Update dots
            document.querySelectorAll('.slider-dot').forEach((dot, index) => {
                dot.classList.toggle('active', index === Math.floor(currentSlide / slidesPerView));
            });
        }

        prevBtn.addEventListener('click', () => {
            currentSlide -= slidesPerView;
            if (currentSlide < 0) currentSlide = totalSlides - slidesPerView;
            updateSlider();
        });

        nextBtn.addEventListener('click', () => {
            currentSlide += slidesPerView;
            if (currentSlide >= totalSlides) currentSlide = 0;
            updateSlider();
        });

        // Touch/drag support
        let isDragging = false;
        let startPos = 0;
        let currentTranslate = 0;
        let prevTranslate = 0;

        slider.addEventListener('mousedown', dragStart);
        slider.addEventListener('mousemove', drag);
        slider.addEventListener('mouseup', dragEnd);
        slider.addEventListener('mouseleave', dragEnd);
        slider.addEventListener('touchstart', dragStart);
        slider.addEventListener('touchmove', drag);
        slider.addEventListener('touchend', dragEnd);

        function dragStart(e) {
            isDragging = true;
            startPos = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
            slider.style.cursor = 'grabbing';
        }

        function drag(e) {
            if (!isDragging) return;
            const currentPos = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
            const diff = currentPos - startPos;
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    currentSlide--;
                } else {
                    currentSlide++;
                }
                updateSlider();
                isDragging = false;
            }
        }

        function dragEnd() {
            isDragging = false;
            slider.style.cursor = 'grab';
        }

        // Initialize slider
        window.addEventListener('resize', updateSlidesPerView);
        updateSlidesPerView();

        // Modal functionality
        const modalOverlay = document.getElementById('modalOverlay');
        const modalClose = document.getElementById('modalClose');
        const bookNowBtns = [
            document.getElementById('bookNowNav'),
            document.getElementById('bookNowHero'),
            document.getElementById('bookNowContact')
        ];

        function openModal() {
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        bookNowBtns.forEach(btn => {
            if (btn) btn.addEventListener('click', openModal);
        });

        modalClose.addEventListener('click', closeModal);

        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
                closeModal();
            }
        });

        // Form submission
        document.getElementById('bookingForm').addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your booking! We will contact you shortly to confirm your appointment.');
            closeModal();
            e.target.reset();
        });

        // Set minimum date to today
        const dateInput = document.getElementById('date');
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);

        // Smooth scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        // Scroll reveal animations
        const revealElements = document.querySelectorAll('.reveal');
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        revealElements.forEach(el => revealObserver.observe(el));
