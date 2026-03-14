document.addEventListener('DOMContentLoaded', () => {
    
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = mobileBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    const animatedElements = document.querySelectorAll('.fade-in, .slide-up');
    
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    animatedElements.forEach(el => {
        appearOnScroll.observe(el);
    });

    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        
        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.4}px)`;
            heroContent.style.opacity = 1 - (scrolled / 600);
        }
    });

    const bookingForm = document.getElementById('bookingForm');
    const formSuccess = document.getElementById('formSuccess');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = bookingForm.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<span>Processing...</span><i class="fas fa-spinner fa-spin"></i>';
            submitBtn.style.opacity = '0.8';
            
            setTimeout(() => {
                bookingForm.style.transition = "opacity 0.4s ease, height 0.4s ease";
                bookingForm.style.opacity = "0";
                
                setTimeout(() => {
                    bookingForm.style.display = "none";
                    formSuccess.style.display = "block";
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.opacity = '1';
                }, 400);

            }, 1200);
        });
    }

    const inputs = document.querySelectorAll('.form-group input, .form-group select');
    inputs.forEach(input => {
        if(input.value !== '') {
            input.classList.add('has-val');
        }
        
        input.addEventListener('blur', () => {
            if(input.value !== '') {
                input.classList.add('has-val');
            } else {
                input.classList.remove('has-val');
            }
        });
    });

});
