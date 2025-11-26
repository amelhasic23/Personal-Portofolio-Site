// Localization System for Portfolio
class Localization {
    constructor() {
        this.currentLanguage = localStorage.getItem('portfolio-language') || 'en';
        this.translations = {
            'en': {
                // Navigation
                'nav.home': 'Home',
                'nav.technologies': 'Technologies',
                'nav.case-studies': 'Case Studies',
                'nav.testimonials': 'Testimonials',
                'nav.contact': 'Contact',
                'nav.logo': 'Portfolio',

                // Hero Section
                'hero.name': 'Amel Hasić',
                'hero.title': 'Software Engineer & Frontend Developer',
                'hero.experience': '4+ Years Experience',
                'hero.intro': 'Software engineer experienced in Front-end development. Interested in development of Mobile applications, Cloud technology and Machine Learning.',
                'hero.cta': 'Let\'s work together',
                'hero.portfolio': 'View Portfolio',

                // Technologies Section
                'tech.title': 'Technologies I Work With',
                'tech.subtitle': 'Building modern web applications with cutting-edge technologies',
                'tech.frontend': 'Frontend',
                'tech.backend': 'Backend',
                'tech.design-tools': 'Design & Tools',

                

                // Testimonials Section
                'testimonials.title': 'Testimonials',
                'testimonials.anel.text': '"Amel was my Webflow student, and I can confidently say he is a highly committed and hardworking individual. I\'ve hired him several times since, and he has consistently delivered excellent results. If you\'re looking for someone who will give their best to complete your Webflow project, look no further—Amel is the right person for the job."',
                'testimonials.anel.name': 'Anel Fetic',
                'testimonials.anel.position': 'Webflow Developer',
                'testimonials.selena.text': '"The student exhibited a great deal of enthusiasm and dedication throughout the Personal Development Program. In concrete tasks, he proved to be an excellent and proactive team player, with a high level of engagement in problem solving and overcoming potential conflicts in interpersonal communication. Since the student showed a high level of involvement, as well as great dedication, and excellently demonstrated teamwork, I heartily recommend him to the future employer or collaborator."',
                'testimonials.selena.name': 'Selena Vračar',
                'testimonials.selena.position': 'M.Psych - Personal Development Consultant',
                // Gordana
                'testimonials.gordana.text': 'Amel has consistently demonstrated a strong commitment to his studies and has shown remarkable progress in mastering the English language, particularly in a business context. His active participation in class discussions and enthusiasm for learning are evident, and he has often contributed thoughtful insights and valuable perspectives. He approaches each task with diligence and creativity, often going above and beyond the requirements. His ability to communicate effectively and work collaboratively will be a great asset in any professional setting. Based on his academic performance and personal qualities, I am confident that Amel Hasić will excel in any future endeavors he pursues. I wholeheartedly recommend Amel Hasić for any opportunity he is seeking.',
                'testimonials.gordana.name': 'Gordana Matorkić',
                'testimonials.gordana.position': 'English Teacher',

                // Contact Section
                'contact.title': 'Get In Touch',
                'contact.subtitle': 'Let\'s connect and discuss your next project',
                'contact.name': 'Your Name',
                'contact.email': 'Please enter your email',
                'contact.phone': 'Enter mobile number (optional)',
                'contact.message': 'Enter your message',
                'contact.submit': 'Send Message',
                'contact.success': 'Message sent successfully! I\'ll get back to you soon.',
                'contact.error.name': 'Please enter your name',
                'contact.error.email': 'Please enter a valid email address',
                'contact.error.message': 'Please enter a message',
                'contact.sending': 'Sending...',

                // Footer
                'footer.text': 'Made with ❤️ by Your Name Here'
            },

            'bs': { // Bosnian
                // Navigation
                'nav.home': 'Početna',
                'nav.technologies': 'Tehnologije',
                'nav.case-studies': 'Studije Slučaja',
                'nav.testimonials': 'Preporuke',
                'nav.contact': 'Kontakt',
                'nav.logo': 'Portfolio',

                // Hero Section
                'hero.name': 'Amel Hasić',
                'hero.title': 'Softverski inženjer i Frontend developer',
                'hero.experience': '4+ godine iskustva',
                'hero.intro': 'Softverski inženjer s iskustvom u front-end razvoju. Zainteresovan za razvoj mobilnih aplikacija, cloud tehnologija i mašinskog učenja.',
                'hero.cta': 'Počnimo',

                // Technologies Section
                'tech.title': 'Tehnologije s Kojima Radim',
                'tech.subtitle': 'Gradim moderne web aplikacije sa najnovijim tehnologijama',
                'tech.frontend': 'Frontend',
                'tech.backend': 'Backend',
                'tech.design-tools': 'Dizajn i Alati',

                

                // Testimonials Section
                'testimonials.title': 'Preporuke',
                'testimonials.anel.text': '"Amel je bio moj Webflow student i mogu s pouzdanjem reći da je izuzetno predan i vrijedan. Angažovao sam ga više puta nakon toga i svaki put je isporučio odlične rezultate. Ako tražite nekoga ko će dati svoj maksimum na vašem Webflow projektu, ne tražite dalje — Amel je prava osoba za taj posao."',
                'testimonials.anel.name': 'Anel Fetić',
                'testimonials.anel.position': 'Webflow Developer',
                'testimonials.selena.text': '"Student je pokazao veliku dozu entuzijazma i posvećenosti tokom Programa ličnog razvoja. U konkretnim zadacima dokazao se kao izvrstan i proaktivan timski igrač, s visokim nivoom angažmana u rješavanju problema i prevazilaženju potencijalnih konflikata u međuljudskoj komunikaciji. S obzirom na visok nivo uključenosti i predanosti, kao i odlično demonstriran timski rad, od srca ga preporučujem budućem poslodavcu ili saradniku."',
                'testimonials.selena.name': 'Selena Vračar',
                'testimonials.selena.position': 'M.psih. – Konsultant za lični razvoj',
                // Gordana
                'testimonials.gordana.text': 'Amel je dosljedno pokazivao snažnu posvećenost učenju i postigao zapažen napredak u savladavanju engleskog jezika, posebno u poslovnom kontekstu. Njegovo aktivno učešće u diskusijama i entuzijazam za učenje su očiti, te često doprinosi promišljenim uvidima i vrijednim perspektivama. Svakom zadatku pristupa marljivo i kreativno, često prevazilazeći zahtjeve. Njegova sposobnost efikasne komunikacije i timskog rada biće velika prednost u svakom profesionalnom okruženju. Na osnovu njegovih postignuća i ličnih kvaliteta, uvjerena sam da će Amel Hasić uspjeti u svim budućim poduhvatima. Iskreno ga preporučujem za svaku priliku koju traži.',
                'testimonials.gordana.name': 'Gordana Matorkić',
                'testimonials.gordana.position': 'Profesorica engleskog jezika',

                // Contact Section
                'contact.title': 'Stupite u Kontakt',
                'contact.subtitle': 'Povežimo se i razgovarajmo o vašem sljedećem projektu',
                'contact.name': 'Vaše Ime',
                'contact.email': 'Molimo unesite vaš email',
                'contact.phone': 'Unesite broj telefona (opcionalno)',
                'contact.message': 'Unesite vašu poruku',
                'contact.submit': 'Pošaljite Poruku',
                'contact.success': 'Poruka uspješno poslana! Javit ću vam se uskoro.',
                'contact.error.name': 'Molimo unesite vaše ime',
                'contact.error.email': 'Molimo unesite valjan email adresu',
                'contact.error.message': 'Molimo unesite poruku',
                'contact.sending': 'Šalje se...',

                // Footer
                'footer.text': 'Napravljeno sa \u2764\ufe0f od strane Amel Hasi\u0107'
            },

            // Optional German translations (can be expanded later)
            'de': {
                'nav.home': 'Start',
                'nav.technologies': 'Technologien',
                'nav.testimonials': 'Referenzen',
                'nav.contact': 'Kontakt',
                'nav.logo': 'Portfolio',
                'hero.name': 'Amel Hasic',
                'hero.title': 'Softwareingenieur & Frontend Entwickler',
                'hero.experience': '4+ Jahre Erfahrung',
                'hero.intro': 'Softwareingenieur mit Erfahrung in der Frontend-Entwicklung. Interessiert an Mobile, Cloud und Machine Learning.',
                'hero.cta': 'Lass uns zusammenarbeiten',
                'hero.portfolio': 'Portfolio ansehen',
                'tech.title': 'Technologien mit denen ich arbeite',
                'tech.subtitle': 'Moderne Webanwendungen mit neuesten Technologien',
                'tech.frontend': 'Frontend',
                'tech.backend': 'Backend',
                'tech.design-tools': 'Design & Tools',
                'testimonials.title': 'Referenzen',
                'testimonials.anel.text': '"Amel war mein Webflow-Schüler, und ich kann mit Zuversicht sagen, dass er sehr engagiert und fleißig ist. Ich habe ihn seitdem mehrfach beauftragt und er hat stets hervorragende Ergebnisse geliefert. Wenn Sie jemanden suchen, der sein Bestes gibt, um Ihr Webflow-Projekt erfolgreich abzuschließen, suchen Sie nicht weiter — Amel ist die richtige Person für den Job."',
                'testimonials.anel.name': 'Anel Fetić',
                'testimonials.anel.position': 'Webflow-Entwickler',
                'testimonials.selena.text': '"Der Student zeigte während des Programms zur persönlichen Entwicklung viel Enthusiasmus und Engagement. In konkreten Aufgaben erwies er sich als ausgezeichneter und proaktiver Teamplayer, mit hohem Engagement bei der Problemlösung und der Überwindung potenzieller Konflikte in der zwischenmenschlichen Kommunikation. Aufgrund seines hohen Einsatzes und seiner großen Hingabe sowie der hervorragend gezeigten Teamarbeit empfehle ich ihn von Herzen jedem zukünftigen Arbeitgeber oder Partner."',
                'testimonials.selena.name': 'Selena Vračar',
                'testimonials.selena.position': 'M.Psych – Beraterin für persönliche Entwicklung',
                'testimonials.gordana.text': 'Amel hat durchweg großes Engagement für sein Studium gezeigt und bemerkenswerte Fortschritte beim Beherrschen der englischen Sprache gemacht, insbesondere im geschäftlichen Kontext. Seine aktive Teilnahme an Diskussionen und seine Lernbegeisterung sind deutlich; er steuert oft durchdachte Einsichten und wertvolle Perspektiven bei. Er geht jede Aufgabe fleißig und kreativ an und übertrifft häufig die Anforderungen. Seine Fähigkeit, effektiv zu kommunizieren und im Team zu arbeiten, ist in jedem beruflichen Umfeld ein großer Vorteil. Aufgrund seiner Leistungen und persönlichen Qualitäten bin ich überzeugt, dass Amel Hasić in seinen zukünftigen Vorhaben erfolgreich sein wird. Ich empfehle ihn von Herzen für jede Gelegenheit, die er anstrebt.',
                'testimonials.gordana.name': 'Gordana Matorkić',
                'testimonials.gordana.position': 'Englischlehrerin',

                // Contact Section
                'contact.title': 'Kontakt aufnehmen',
                'contact.subtitle': 'Lass uns dein n\u00e4chstes Projekt besprechen',
                'contact.name': 'Dein Name',
                'contact.email': 'Bitte E-Mail eingeben',
                'contact.phone': 'Handynummer (optional)',
                'contact.message': 'Nachricht eingeben',
                'contact.submit': 'Nachricht senden',
                'contact.success': 'Nachricht erfolgreich gesendet! Ich melde mich bald.',
                'contact.error.name': 'Bitte gib deinen Namen ein',
                'contact.error.email': 'Bitte gib eine g\u00fcltige E-Mail ein',
                'contact.error.message': 'Bitte gib eine Nachricht ein',
                'contact.sending': 'Senden...',
                'footer.text': 'Mit \u2764\ufe0f erstellt von Amel Hasi\u0107'
            }
        };

        this.init();
    }

    init() {
        this.deduplicateLanguageSelectors();
        this.hydrateLanguageSelector();
        this.translatePage();
        this.bindEvents();
    }

    // Ensure only one language selector exists in the DOM
    deduplicateLanguageSelectors() {
        const selectors = document.querySelectorAll('.language-selector');
        if (selectors.length > 1) {
            selectors.forEach((el, idx) => {
                if (idx > 0) el.remove();
            });
        }
        // Ensure unique IDs inside the selector
        const btns = document.querySelectorAll('#languageBtn');
        btns.forEach((el, idx) => { if (idx > 0) el.removeAttribute('id'); });
        const opts = document.querySelectorAll('#languageOptions');
        opts.forEach((el, idx) => { if (idx > 0) el.removeAttribute('id'); });
    }

    // Use the existing selector in index.html instead of creating another one
    hydrateLanguageSelector() {
        const btn = document.getElementById('languageBtn');
        const options = document.getElementById('languageOptions');
        if (!btn || !options) return;

        // Set initial state
        const flagSpan = btn.querySelector('.flag');
        const textSpan = btn.querySelector('.language-text');
        if (flagSpan) flagSpan.className = `flag flag-${this.currentLanguage}`;
        if (textSpan) textSpan.textContent = this.getLanguageName(this.currentLanguage);

        // Active option
        document.querySelectorAll('.language-option').forEach(opt => {
            opt.classList.toggle('active', opt.dataset.lang === this.currentLanguage);
        });
    }

    bindEvents() {
        const languageBtn = document.getElementById('languageBtn');
        const languageOptions = document.getElementById('languageOptions');
        const optionButtons = document.querySelectorAll('.language-option');

        if (languageBtn && languageOptions) {
            languageBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                languageOptions.classList.toggle('show');
                // toggle on the actual selector container
                document.getElementById('languageSelector')?.classList.toggle('active');
            });
        }

        optionButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const lang = e.currentTarget.dataset.lang;
                this.changeLanguage(lang);
            });
        });

        // Close dropdown when clicking outside (use .language-selector)
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.language-selector')) {
                languageOptions?.classList.remove('show');
                document.getElementById('languageSelector')?.classList.remove('active');
            }
        });
    }

    changeLanguage(lang) {
        this.currentLanguage = lang;
        localStorage.setItem('portfolio-language', lang);
        
        // Update button text
        const languageBtn = document.getElementById('languageBtn');
        if (languageBtn) {
            const flagSpan = languageBtn.querySelector('.flag');
            const textSpan = languageBtn.querySelector('.language-text');
            if (flagSpan) flagSpan.className = `flag flag-${lang}`;
            if (textSpan) textSpan.textContent = this.getLanguageName(lang);
        }
        
        // Update active state
        document.querySelectorAll('.language-option').forEach(opt => {
            opt.classList.toggle('active', opt.dataset.lang === lang);
        });
        
        // Close dropdown
    document.getElementById('languageOptions')?.classList.remove('show');
    document.querySelector('.language-dropdown')?.classList.remove('active');
        
        // Translate page
        this.translatePage();
    }

    getLanguageName(lang) {
        const names = {
            'en': 'English',
            'bs': 'Bosanski', 
            'de': 'Deutsch'
        };
        return names[lang] || 'English';
    }

    translatePage() {
    const elements = document.querySelectorAll('[data-i18n]');
        
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.getTranslation(key);
            
            if (translation) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translation;
                } else {
                    element.textContent = translation;
                }
            }
        });

        // Update page title and meta description based on language
        // Keep original title if custom, otherwise set based on translation
        const defaultTitle = 'Amel Hasić - Software Engineer Portfolio';
        const translatedLogo = this.getTranslation('nav.logo');
        if (document.title === defaultTitle || !document.title) {
            document.title = `${translatedLogo} - Portfolio`;
        }
        
        // Update HTML lang attribute
        document.documentElement.lang = this.currentLanguage;
    }

    getTranslation(key) {
        return this.translations[this.currentLanguage]?.[key] || this.translations['en'][key] || key;
    }
}

// Initialize localization when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.localizationInstance = new Localization();
});