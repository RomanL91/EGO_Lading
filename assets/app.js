/**
 * Landing Page JavaScript
 * Функции: переключение темы, плавный скролл, accordion, загрузка резюме
 */

(function () {
    'use strict';

    // ====================================
    // Theme Toggle (Dark Mode)
    // ====================================

    function initTheme() {
        const themeToggle = document.getElementById('themeToggle');
        const html = document.documentElement;

        // Проверяем сохранённую тему или системные настройки
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const currentTheme = savedTheme || (prefersDark ? 'dark' : 'light');

        // Применяем тему
        html.setAttribute('data-theme', currentTheme);

        // Обработчик переключения темы
        if (themeToggle) {
            themeToggle.addEventListener('click', function () {
                const currentTheme = html.getAttribute('data-theme');
                const newTheme = currentTheme === 'light' ? 'dark' : 'light';

                html.setAttribute('data-theme', newTheme);
                localStorage.setItem('theme', newTheme);

                // Добавляем небольшую анимацию кнопке
                this.style.transform = 'rotate(360deg)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 300);
            });
        }
    }

    // ====================================
    // Smooth Scroll для якорных ссылок
    // ====================================

    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');

                // Игнорируем пустые якоря
                if (href === '#' || href === '#!') {
                    e.preventDefault();
                    return;
                }

                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    e.preventDefault();

                    const headerOffset = 80; // Высота фиксированного хедера
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ====================================
    // Accordion для кейсов
    // ====================================

    function initAccordion() {
        const caseCards = document.querySelectorAll('.case-card');

        caseCards.forEach(card => {
            const header = card.querySelector('.case-card__header');
            const details = card.querySelector('.case-card__details');

            if (header && details) {
                header.addEventListener('click', function () {
                    const isOpen = card.classList.contains('is-open');

                    // Закрываем все остальные карточки (опционально)
                    // Раскомментируйте, если нужно закрывать другие при открытии одной
                    /*
                    caseCards.forEach(otherCard => {
                        if (otherCard !== card) {
                            otherCard.classList.remove('is-open');
                        }
                    });
                    */

                    // Переключаем текущую карточку
                    card.classList.toggle('is-open');

                    // Обновляем aria-expanded для доступности
                    const toggle = header.querySelector('.case-card__toggle');
                    if (toggle) {
                        toggle.setAttribute('aria-expanded', !isOpen);
                    }
                });

                // Устанавливаем начальное состояние aria-expanded
                const toggle = header.querySelector('.case-card__toggle');
                if (toggle) {
                    toggle.setAttribute('aria-expanded', 'false');
                }
            }
        });
    }

    // ====================================
    // FAQ Accordion
    // ====================================

    function initFAQ() {
        const faqItems = document.querySelectorAll('.faq-item');

        faqItems.forEach(item => {
            const question = item.querySelector('.faq-item__question');
            const answer = item.querySelector('.faq-item__answer');

            if (question && answer) {
                question.addEventListener('click', function () {
                    const isOpen = item.classList.contains('is-open');

                    // Переключаем текущий вопрос
                    item.classList.toggle('is-open');

                    // Обновляем aria-expanded для доступности
                    const toggle = question.querySelector('.faq-item__toggle');
                    if (toggle) {
                        toggle.setAttribute('aria-expanded', !isOpen);
                    }
                });

                // Устанавливаем начальное состояние aria-expanded
                const toggle = question.querySelector('.faq-item__toggle');
                if (toggle) {
                    toggle.setAttribute('aria-expanded', 'false');
                }
            }
        });
    }

    // ====================================
    // Download Resume (Заглушка)
    // ====================================

    window.downloadResume = function () {
        // TODO: Заменить на реальную ссылку на PDF-резюме
        alert('TODO: Добавьте ссылку на PDF-файл резюме.\n\nПример реализации:\nwindow.location.href = "/path/to/resume.pdf";');

        // Когда будет готово резюме, раскомментируйте эту строку:
        // window.location.href = '/assets/Roman_Lebedev_Resume.pdf';

        // Или используйте fetch для скачивания:
        /*
        fetch('/assets/Roman_Lebedev_Resume.pdf')
            .then(response => response.blob())
            .then(blob => {
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'Roman_Lebedev_Resume.pdf';
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);
            })
            .catch(error => console.error('Ошибка при скачивании:', error));
        */
    };

    // ====================================
    // Contact Form Handler
    // ====================================

    function initContactForm() {
        const form = document.getElementById('contactForm');
        const successMessage = document.getElementById('formSuccess');

        if (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();

                // Собираем данные формы
                const formData = {
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    telegram: document.getElementById('telegram').value,
                    message: document.getElementById('message').value
                };

                console.log('Form submitted:', formData);

                // TODO: Интеграция с backend или email-сервисом
                // Пример с Formspree:
                /*
                fetch('https://formspree.io/f/YOUR_FORM_ID', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                })
                .then(response => response.json())
                .then(data => {
                    // Показываем сообщение об успехе
                    successMessage.classList.add('show');
                    form.reset();
                    
                    // Скрываем через 5 секунд
                    setTimeout(() => {
                        successMessage.classList.remove('show');
                    }, 5000);
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert('Произошла ошибка при отправке. Попробуйте написать напрямую.');
                });
                */

                // Временная заглушка (пока нет backend)
                alert(`TODO: Интегрировать отправку формы.\n\nДанные формы:\nИмя: ${formData.name}\nEmail: ${formData.email}\nTelegram: ${formData.telegram}\nСообщение: ${formData.message}\n\nСейчас можно:\n1. Использовать Formspree.io\n2. Настроить свой backend\n3. Отправлять на email через EmailJS`);

                // Показываем успешное сообщение (для демо)
                successMessage.classList.add('show');
                form.reset();

                setTimeout(() => {
                    successMessage.classList.remove('show');
                }, 5000);
            });
        }
    }

    // ====================================
    // Header Scroll Effect (опционально)
    // ====================================

    function initHeaderScroll() {
        const header = document.querySelector('.header');
        let lastScrollTop = 0;

        window.addEventListener('scroll', function () {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            // Добавляем тень при скролле
            if (scrollTop > 10) {
                header.style.boxShadow = 'var(--shadow-md)';
            } else {
                header.style.boxShadow = 'none';
            }

            lastScrollTop = scrollTop;
        }, { passive: true });
    }

    // ====================================
    // Fade-in Animation при появлении в viewport
    // ====================================

    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Наблюдаем за элементами, которые должны появляться с анимацией
        const animatedElements = document.querySelectorAll(
            '.service-card, .case-card, .tech-item, .process-step, .testimonial-card, .blog-card'
        );

        animatedElements.forEach(el => {
            observer.observe(el);
        });
    }

    // ====================================
    // Anti-CLS: Резервируем пространство для изображений
    // ====================================

    function initAntiCLS() {
        // Убедимся, что изображения имеют правильные размеры
        const images = document.querySelectorAll('img[width][height]');

        images.forEach(img => {
            // Добавляем aspect-ratio для предотвращения layout shift
            const width = img.getAttribute('width');
            const height = img.getAttribute('height');

            if (width && height) {
                img.style.aspectRatio = `${width} / ${height}`;
            }
        });
    }

    // ====================================
    // Keyboard Navigation для доступности
    // ====================================

    function initKeyboardNav() {
        // Обработка Enter/Space для кнопок-переключателей accordion
        document.addEventListener('keydown', function (e) {
            if (e.target.classList.contains('case-card__header')) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    e.target.click();
                }
            }
        });
    }

    // ====================================
    // Lazy Loading для тяжёлого контента (если будет)
    // ====================================

    function initLazyLoading() {
        // Проверяем поддержку Intersection Observer
        if ('IntersectionObserver' in window) {
            const lazyImages = document.querySelectorAll('img[loading="lazy"]');

            const imageObserver = new IntersectionObserver(function (entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                        }
                        imageObserver.unobserve(img);
                    }
                });
            });

            lazyImages.forEach(img => imageObserver.observe(img));
        }
    }

    // ====================================
    // Performance Monitoring (опционально)
    // ====================================

    function logPerformanceMetrics() {
        if ('PerformanceObserver' in window) {
            // Web Vitals: LCP
            const lcpObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const lastEntry = entries[entries.length - 1];
                console.log('LCP (Largest Contentful Paint):', lastEntry.renderTime || lastEntry.loadTime);
            });
            lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

            // Web Vitals: CLS
            let clsScore = 0;
            const clsObserver = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    if (!entry.hadRecentInput) {
                        clsScore += entry.value;
                    }
                }
                console.log('CLS (Cumulative Layout Shift):', clsScore);
            });
            clsObserver.observe({ entryTypes: ['layout-shift'] });
        }
    }

    // ====================================
    // Инициализация всех функций при загрузке DOM
    // ====================================

    function init() {
        // Основные функции
        initTheme();
        initSmoothScroll();
        initAccordion();
        initFAQ();
        initContactForm();
        initHeaderScroll();
        initAntiCLS();
        initKeyboardNav();
        initLazyLoading();

        // Анимации после полной загрузки страницы
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initScrollAnimations);
        } else {
            initScrollAnimations();
        }

        // Performance monitoring (только в dev-режиме)
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            logPerformanceMetrics();
        }

        console.log('🚀 Лендинг инициализирован');
    }

    // Запускаем инициализацию
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // ====================================
    // Service Worker регистрация (опционально, для PWA)
    // ====================================

    /*
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => console.log('SW registered:', registration))
                .catch(error => console.log('SW registration failed:', error));
        });
    }
    */

})();