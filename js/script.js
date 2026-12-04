/**
 * Script principal du site vitrine IKA SOW
 * Fonctionnalités :
 * 1. Menu de navigation responsive (mobile)
 * 2. Filtrage dynamique des biens sur la page Galerie
 * 3. Validation complète et message de confirmation sur la page Contact
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ======================================================================
       1. MENU MOBILE
       ====================================================================== */
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');

    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('open');
            mobileMenuBtn.setAttribute('aria-expanded', isOpen);
        });
    }

    /* ======================================================================
       2. FILTRES DE LA PAGE GALERIE (Tous / Vente / Location)
       ====================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const propertyCards = document.querySelectorAll('#gallery-grid .property-card');

    if (filterButtons.length > 0 && propertyCards.length > 0) {
        filterButtons.forEach((button) => {
            button.addEventListener('click', () => {
                // Retirer l'état actif de tous les boutons
                filterButtons.forEach((btn) => btn.classList.remove('active'));
                // Activer le bouton cliqué
                button.classList.add('active');

                const selectedFilter = button.getAttribute('data-filter');

                propertyCards.forEach((card) => {
                    const cardCategory = card.getAttribute('data-category');

                    if (selectedFilter === 'all' || cardCategory === selectedFilter) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });
    }

    /* ======================================================================
       3. VALIDATION DU FORMULAIRE DE CONTACT
       ====================================================================== */
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        const fullnameInput = document.getElementById('fullname');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');

        const errorFullname = document.getElementById('error-fullname');
        const errorEmail = document.getElementById('error-email');
        const errorMessage = document.getElementById('error-message');
        const formFeedback = document.getElementById('form-feedback');

        // Expression régulière standard pour vérifier le format d'un e-mail
        const isValidEmail = (email) => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        };

        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();

            let isFormValid = true;

            // Réinitialiser les messages d'erreur précédents
            errorFullname.textContent = '';
            errorEmail.textContent = '';
            errorMessage.textContent = '';
            fullnameInput.classList.remove('input-error');
            emailInput.classList.remove('input-error');
            messageInput.classList.remove('input-error');
            formFeedback.hidden = true;

            // Vérification du nom complet
            if (fullnameInput.value.trim() === '') {
                errorFullname.textContent = 'Veuillez renseigner votre nom complet.';
                fullnameInput.classList.add('input-error');
                isFormValid = false;
            }

            // Vérification de l'adresse e-mail
            const emailValue = emailInput.value.trim();
            if (emailValue === '') {
                errorEmail.textContent = 'Veuillez renseigner votre adresse e-mail.';
                emailInput.classList.add('input-error');
                isFormValid = false;
            } else if (!isValidEmail(emailValue)) {
                errorEmail.textContent = 'Veuillez saisir une adresse e-mail valide.';
                emailInput.classList.add('input-error');
                isFormValid = false;
            }

            // Vérification du message
            if (messageInput.value.trim() === '') {
                errorMessage.textContent = 'Veuillez décrire votre projet ou votre demande.';
                messageInput.classList.add('input-error');
                isFormValid = false;
            }

            // Affichage du résultat
            if (isFormValid) {
                formFeedback.textContent = 'Merci. Votre demande a bien été enregistrée. L’équipe IKA SOW vous recontactera dans les plus brefs délais.';
                formFeedback.className = 'form-feedback success';
                formFeedback.hidden = false;
                contactForm.reset();
            } else {
                formFeedback.textContent = 'Veuillez corriger les champs indiqués ci-dessus avant d’envoyer votre demande.';
                formFeedback.className = 'form-feedback error';
                formFeedback.hidden = false;
            }
        });
    }



    /* ======================================================================
       4. EFFET DE DÉFILEMENT DISCRET (HEADER & APPARITION DOUCE)
       ====================================================================== */
    const siteHeader = document.querySelector('.site-header');
    if (siteHeader) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 12) {
                siteHeader.classList.add('scrolled');
            } else {
                siteHeader.classList.remove('scrolled');
            }
        }, { passive: true });
    }

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    if (revealElements.length > 0 && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        revealElements.forEach((el) => observer.observe(el));
    } else {
        revealElements.forEach((el) => el.classList.add('is-visible'));
     }
  });

