/* =================================================================
   CIPA KENYA — Main JavaScript
   Community Initiative in Poverty Alleviation
   ================================================================= */

(function () {
    'use strict';

    /* ---------- MOBILE NAV TOGGLE ---------- */
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        document.querySelectorAll('.nav-link').forEach(function (link) {
            link.addEventListener('click', function () {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    /* ---------- NAV STYLE ON SCROLL ---------- */
    const navHeader = document.getElementById('navHeader');
    function handleScroll() {
        if (window.scrollY > 30) navHeader.classList.add('scrolled');
        else navHeader.classList.remove('scrolled');
    }
    if (navHeader) {
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
    }

    /* ---------- SMOOTH SCROLL FOR ANCHOR LINKS ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId.length < 2) return;
            const targetEl = document.querySelector(targetId);
            if (!targetEl) return;
            e.preventDefault();
            const navHeight = navHeader ? navHeader.offsetHeight : 0;
            const offsetTop = targetEl.getBoundingClientRect().top + window.scrollY - navHeight - 8;
            window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        });
    });

    /* ---------- INTERSECTION OBSERVER REVEAL ---------- */
    const revealEls = document.querySelectorAll(
        '.pillar-card, .value-card, .impact-item, .mvv-card, .value-item, .network-card, ' +
        '.subprogram, .how-card, .audience-card, .involve-card, .faq-item, .connection-item, ' +
        '.problem-stat, .stat-card, .contact-item, .wifi-feature'
    );

    if ('IntersectionObserver' in window && revealEls.length > 0) {
        revealEls.forEach(function (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)';
        });

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const delay = (Array.from(revealEls).indexOf(el) % 4) * 70;
                    setTimeout(function () {
                        el.style.opacity = '1';
                        el.style.transform = 'translateY(0)';
                    }, delay);
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        revealEls.forEach(function (el) { observer.observe(el); });
    }

    /* ---------- CONTACT FORM HANDLING ---------- */
    const contactForm = document.getElementById('contactForm');
    const formNote = document.getElementById('formNote');

    // Pre-fill subject from URL query string (e.g., contact.html?subject=volunteer)
    if (contactForm) {
        try {
            const urlParams = new URLSearchParams(window.location.search);
            const subjectParam = urlParams.get('subject');
            if (subjectParam) {
                const subjectField = document.getElementById('subject');
                if (subjectField) {
                    for (let i = 0; i < subjectField.options.length; i++) {
                        if (subjectField.options[i].value === subjectParam) {
                            subjectField.selectedIndex = i;
                            break;
                        }
                    }
                }
            }
        } catch (err) {
            // Silently ignore — older browsers without URLSearchParams
        }

        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            if (formNote) {
                formNote.textContent = '';
                formNote.className = 'form-note';
            }

            const name = contactForm.name.value.trim();
            const email = contactForm.email.value.trim();
            const subject = contactForm.subject.value;
            const message = contactForm.message.value.trim();

            if (!name || !email || !subject || !message) {
                if (formNote) {
                    formNote.textContent = 'Please fill in all fields.';
                    formNote.classList.add('error');
                }
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                if (formNote) {
                    formNote.textContent = 'Please enter a valid email address.';
                    formNote.classList.add('error');
                }
                return;
            }

            // Friendly subject label
            const subjectLabels = {
                volunteer: 'Volunteer inquiry',
                partner: 'Partnership inquiry',
                wifi: 'Community WiFi',
                programs: 'Programmes inquiry',
                donate: 'Donation / support',
                press: 'Press & media',
                other: 'General inquiry'
            };
            const subjectLabel = subjectLabels[subject] || subject;

            const subjectLine = '[CIPA Website] ' + subjectLabel + ' — ' + name;
            const body =
                'Name: ' + name + '\n' +
                'Email: ' + email + '\n' +
                'Subject: ' + subjectLabel + '\n\n' +
                'Message:\n' + message;

            const mailtoUrl =
                'mailto:info.cipakenya@gmail.com' +
                '?subject=' + encodeURIComponent(subjectLine) +
                '&body=' + encodeURIComponent(body);

            window.location.href = mailtoUrl;

            if (formNote) {
                formNote.textContent = 'Opening your email app… If nothing happens, please email us directly at info.cipakenya@gmail.com';
                formNote.classList.add('success');
            }

            setTimeout(function () { contactForm.reset(); }, 1500);
        });
    }

    /* ---------- FOOTER YEAR ---------- */
    const footerYear = document.getElementById('footerYear');
    if (footerYear) footerYear.textContent = new Date().getFullYear();

})();
