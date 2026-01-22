// ============================================
// بيانات المشاريع
// ============================================
const projects = [
    {
        id: 1,
        title: { ar: 'موقع شركة ماجينت', en: 'Magent Company Website' },
        description: { ar: 'موقع احترافي لشركة ماجينت المتخصصة في تنظيم المؤتمرات والمعارض مع نظام إدارة محتوى متقدم', en: 'Professional website for Magent company specialized in organizing conferences and exhibitions with advanced CMS' },
        category: 'development',
        tags: ['WordPress', 'PHP', 'CSS'],
        image: 'image/Magnet.png',
        link: 'https://magnet-sa.com',
        date: '2025'
    },
    {
        id: 2,
        title: { ar: 'المدير المالي لشركة هاي لايت السعودية', en: 'Forever Store' },
        description: { ar: 'موقع شخصي للمدير المالي لشركة هاي لايت السعودية', en: 'Personal website of the Chief Financial Officer of Highlight Saudi Arabia' },
        category: 'development',
        tags: ['HTML', 'CSS', 'JS'],
        image: 'image/Mohamed Farag.png',
        link: 'https://4ever-ksa.com',
        date: '2026'
    },
    {
        id: 3,
        title: { ar: 'تحليل بيانات المبيعات', en: 'Sales Data Analysis' },
        description: { ar: 'تحليل شامل لبيانات المبيعات مع إنشاء لوحات تحكم تفاعلية في Excel', en: 'Comprehensive sales data analysis with interactive dashboards in Power BI' },
        category: 'data',
        tags: ['Power BI', 'Excel', 'SQL'],
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000',
        link: 'https://example.com/sales-analysis',
        date: '2024'
    },
    {
        id: 4,
        title: { ar: 'تطبيق ويب تفاعلي', en: 'Interactive Web App' },
        description: { ar: 'تطبيق ويب حديث باستخدام JavaScript وواجهة مستخدم جذابة', en: 'Modern web application using JavaScript with attractive user interface' },
        category: 'development',
        tags: ['JavaScript', 'HTML5', 'CSS3'],
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000',
        link: 'https://example.com/webapp',
        date: '2024'
    },
    {
        id: 5,
        title: { ar: 'سحب بيانات من مواقع', en: 'Web Scraping Project' },
        description: { ar: 'استخراج وتحليل البيانات من مواقع متعددة باستخدام Python', en: 'Data extraction and analysis from multiple websites using Python' },
        category: 'data',
        tags: ['Python', 'BeautifulSoup', 'Pandas'],
        image: 'https://images.unsplash.com/photo-1509966756634-9c23dd6e6815?w=1000',
        link: 'https://example.com/scraping',
        date: '2023'
    },
    {
        id: 6,
        title: { ar: 'لوحة تحكم تحليلية', en: 'Analytics Dashboard' },
        description: { ar: 'لوحة تحكم شاملة لتحليل بيانات الأعمال في Tableau', en: 'Comprehensive dashboard for business data analysis in Tableau' },
        category: 'data',
        tags: ['Tableau', 'Data Visualization', 'Analytics'],
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000',
        link: 'https://example.com/dashboard',
        date: '2024'
    }
];

// ============================================
// بيانات الشهادات
// ============================================
const certificates = [
    {
        id: 1,
        title: { ar: 'شهادة تطوير الويب المتقدم', en: 'Advanced Web Development Certificate' },
        organization: { ar: 'منحة وزارة الأتصالات المصرية', en: 'Egyptian Ministry of Communications grant' },
        image: 'image/Egyptian Ministry of Communications grant.jpg',
        date: '2022'
    },
    {
        id: 2,
        title: { ar: 'شهادة في تطوير الوجهات الامامية للويب', en: 'Certificate in Web Front-End Development' },
        organization: { ar: 'منصة كورسيرا', en: 'Coursera Platform' },
        image: 'image/Certificate in Web Front-End Development.jpg',
        date: '2023'
    },
    {
        id: 3,
        title: { ar: 'شهادة تحليل البيانات', en: 'Data Analysis Certificate' },
        organization: { ar: 'مازن انليتكس', en: 'Mazen Analytics' },
        image: 'image/Mazen_Analytics_Certificate (3)_page-0001.jpg',
        date: '2026'
    },
    {
        id: 4,
        title: { ar: 'شهادة Power BI', en: 'Power BI Certificate' },
        organization: { ar: 'داتا كامب', en: 'Data Camp' },
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000',
        date: '2026'
    },
    {
        id: 5,
        title: { ar: 'شهادة CSS', en: 'CSS Certificate' },
        organization: { ar: 'سلوليرن', en: 'Sololearn' },
        image: 'image/SoloLearn.jpg',
        date: '2023'
    },
    {
        id: 6,
        title: { ar: 'شهادة JavaScript', en: 'JavaScript Certificate' },
        organization: { ar: 'سلوليرن', en: 'Sololearn' },
        image: 'image/JavaScript.jpg',
        date: '2023'
    },
    {
        id: 7,
        title: { ar: 'شهادة Google', en: 'Google Certificate' },
        organization: { ar: 'جوجل', en: 'SGoogle' },
        image: 'image/Google.jpg',
        date: '2021'
    }
];

// ============================================
// متغيرات عامة
// ============================================
let currentLang = 'ar';
let currentCertIndex = 0;

// ============================================
// تأثير الكتابة المتحركة
// ============================================
const typingTexts = {
    ar: 'مطور ويب ومحلل بيانات متخصص في بناء تجارب رقمية استثنائية. أحول أفكارك إلى مواقع وتطبيقات احترافية بأحدث التقنيات.',
    en: 'Web Developer and Data Analyst specialized in building exceptional digital experiences. I transform your ideas into professional websites and applications using the latest technologies.'
};

let typingIndex = 0;
let isDeleting = false;
let typingSpeed = 50;

function typeText() {
    const typedElement = document.querySelector('.typed-text');
    if (!typedElement) return;
    
    const currentText = typingTexts[currentLang];
    
    if (!isDeleting && typingIndex <= currentText.length) {
        typedElement.textContent = currentText.substring(0, typingIndex);
        typingIndex++;
        setTimeout(typeText, typingSpeed);
    } else if (isDeleting && typingIndex > 0) {
        typedElement.textContent = currentText.substring(0, typingIndex);
        typingIndex--;
        setTimeout(typeText, typingSpeed / 2);
    } else if (!isDeleting && typingIndex === currentText.length) {
        setTimeout(() => {
            isDeleting = false;
        }, 3000);
    }
}

// ============================================
// شاشة التحميل
// ============================================
window.addEventListener('load', () => {
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.classList.add('fade-out');
        }
    }, 2500);
    setTimeout(typeText, 3000);
});

// ============================================
// رصد التمرير لتفعيل الأنيميشن
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// ============================================
// عرض المشاريع
// ============================================
function renderPortfolio(filter = 'all') {
    const grid = document.getElementById('portfolioGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    projects.forEach(project => {
        if (filter === 'all' || project.category === filter) {
            const item = document.createElement('div');
            item.className = 'portfolio-item fade-in';
            item.innerHTML = `
                <img src="${project.image}" alt="${project.title[currentLang]}" loading="lazy">
                <div class="portfolio-overlay">
                    <h3>${project.title[currentLang]}</h3>
                    <p>${project.description[currentLang]}</p>
                    <div class="portfolio-tags">
                        ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                </div>
            `;
            item.addEventListener('click', () => openProjectModal(project));
            grid.appendChild(item);
            observer.observe(item);
        }
    });
}

// ============================================
// عرض الشهادات
// ============================================
function renderCertificates() {
    const grid = document.getElementById('certificatesGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    certificates.forEach((cert, index) => {
        const item = document.createElement('div');
        item.className = 'certificate-card fade-in';
        item.onclick = () => openCertModal(index);
        item.innerHTML = `
            <div class="certificate-icon"><i class="fa-solid fa-certificate"></i></div>
            <h3>${cert.title[currentLang]}</h3>
            <p>${cert.organization[currentLang]}</p>
            <p class="certificate-date">${cert.date}</p>
        `;
        grid.appendChild(item);
        observer.observe(item);
    });
}

// ============================================
// فلتر المشاريع
// ============================================
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        const filter = e.target.getAttribute('data-filter');
        renderPortfolio(filter);
    }
});

// ============================================
// نافذة المشروع المنبثقة
// ============================================
function openProjectModal(project) {
    const modal = document.getElementById('projectModal');
    if (!modal) return;
    
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalTags = document.getElementById('modalTags');
    const modalLink = document.getElementById('modalLink');
    
    if (modalTitle) modalTitle.textContent = project.title[currentLang];
    if (modalDescription) modalDescription.textContent = project.description[currentLang];
    if (modalTags) modalTags.innerHTML = project.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
    if (modalLink) modalLink.href = project.link;
    
    modal.classList.add('active');
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    if (modal) modal.classList.remove('active');
}

// ============================================
// نافذة الشهادات المنبثقة
// ============================================
function openCertModal(index) {
    currentCertIndex = index;
    updateCertModalContent();
    const modal = document.getElementById('certModal');
    if (modal) modal.classList.add('active');
}

function updateCertModalContent() {
    const cert = certificates[currentCertIndex];
    const imgElement = document.getElementById('certImage');
    const titleElement = document.getElementById('certTitle');
    
    if (!imgElement || !titleElement) return;
    
    imgElement.style.opacity = '0';
    imgElement.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        imgElement.src = cert.image;
        titleElement.textContent = cert.title[currentLang];
        imgElement.onload = () => {
            imgElement.style.transition = 'all 0.3s ease';
            imgElement.style.opacity = '1';
            imgElement.style.transform = 'scale(1)';
        };
    }, 150);
}

function changeCert(direction) {
    currentCertIndex += direction;
    if (currentCertIndex >= certificates.length) currentCertIndex = 0;
    if (currentCertIndex < 0) currentCertIndex = certificates.length - 1;
    updateCertModalContent();
}

function closeCertModal() {
    const modal = document.getElementById('certModal');
    if (modal) modal.classList.remove('active');
}

// ============================================
// إغلاق النوافذ المنبثقة
// ============================================
const projectModal = document.getElementById('projectModal');
if (projectModal) {
    projectModal.addEventListener('click', (e) => {
        if (e.target.id === 'projectModal') closeProjectModal();
    });
}

const certModal = document.getElementById('certModal');
if (certModal) {
    certModal.addEventListener('click', (e) => {
        if (e.target.id === 'certModal') closeCertModal();
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (projectModal && projectModal.classList.contains('active')) {
            closeProjectModal();
        }
        if (certModal && certModal.classList.contains('active')) {
            closeCertModal();
        }
    }
    
    if (certModal && certModal.classList.contains('active')) {
        if (e.key === 'ArrowLeft') {
            changeCert(currentLang === 'ar' ? -1 : 1);
        } else if (e.key === 'ArrowRight') {
            changeCert(currentLang === 'ar' ? 1 : -1);
        }
    }
});

// ============================================
// تبديل اللغة
// ============================================
function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    const html = document.documentElement;
    const langSwitch = document.getElementById('langSwitch');
    
    if (currentLang === 'en') {
        html.setAttribute('lang', 'en');
        html.setAttribute('dir', 'ltr');
        if (langSwitch) langSwitch.textContent = 'العربية';
    } else {
        html.setAttribute('lang', 'ar');
        html.setAttribute('dir', 'rtl');
        if (langSwitch) langSwitch.textContent = 'English';
    }
    
    document.querySelectorAll('[data-ar]').forEach(el => {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = el.getAttribute('data-' + currentLang);
        } else {
            el.textContent = el.getAttribute('data-' + currentLang);
        }
    });
    
    const activeFilter = document.querySelector('.filter-btn.active');
    const filter = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';
    renderPortfolio(filter);
    renderCertificates();
    
    typingIndex = 0;
    isDeleting = false;
    const typedElement = document.querySelector('.typed-text');
    if (typedElement) typedElement.textContent = '';
    typeText();
}

// ============================================
// القائمة المحمولة
// ============================================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });
}

// ============================================
// تأثير تمرير الشريط العلوي
// ============================================
const navbar = document.getElementById('navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ============================================
// زر العودة لأعلى
// ============================================
const scrollTopBtn = document.getElementById('scrollTop');
if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ============================================
// نموذج التواصل
// ============================================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message')
        };
        
        try {
            // هنا يمكنك إضافة كود إرسال البريد الإلكتروني
            // مثل استخدام EmailJS أو API خاص بك
            
            const successMessage = document.getElementById('successMessage');
            if (successMessage) {
                successMessage.classList.add('show');
                contactForm.reset();
                
                setTimeout(() => {
                    successMessage.classList.remove('show');
                }, 5000);
            }
            
        } catch (error) {
            console.error('Error:', error);
            alert(currentLang === 'ar' ? 'حدث خطأ أثناء الإرسال. حاول مرة أخرى.' : 'An error occurred while sending. Try again.');
        }
    });
}

// ============================================
// حماية الكود - منع الكليك اليمين و Inspect
// ============================================

// منع الكليك اليمين
// document.addEventListener('contextmenu', (e) => {
//     e.preventDefault();
//     return false;
// });

// // منع اختصارات لوحة المفاتيح للمطورين
// document.addEventListener('keydown', (e) => {
//     // منع F12
//     if (e.key === 'F12') {
//         e.preventDefault();
//         return false;
//     }
    
//     // منع Ctrl+Shift+I (فتح DevTools)
//     if (e.ctrlKey && e.shiftKey && e.key === 'I') {
//         e.preventDefault();
//         return false;
//     }
    
//     // منع Ctrl+Shift+J (فتح Console)
//     if (e.ctrlKey && e.shiftKey && e.key === 'J') {
//         e.preventDefault();
//         return false;
//     }
    
//     // منع Ctrl+U (عرض المصدر)
//     if (e.ctrlKey && e.key === 'u') {
//         e.preventDefault();
//         return false;
//     }
    
//     // منع Ctrl+Shift+C (Element Picker)
//     if (e.ctrlKey && e.shiftKey && e.key === 'C') {
//         e.preventDefault();
//         return false;
//     }
    
//     // منع Ctrl+S (حفظ الصفحة)
//     if (e.ctrlKey && e.key === 's') {
//         e.preventDefault();
//         return false;
//     }
// });

// // منع السحب والإفلات للنصوص والصور
// document.addEventListener('dragstart', (e) => {
//     e.preventDefault();
//     return false;
// });

// // منع التحديد للنصوص (اختياري - قد يكون مزعج للمستخدمين)
// // document.addEventListener('selectstart', (e) => {
// //     e.preventDefault();
// //     return false;
// // });

// // كشف فتح DevTools (طريقة متقدمة)
// (function() {
//     const devtools = /./;
//     devtools.toString = function() {
//         this.opened = true;
//     }
    
//     const checkDevTools = setInterval(() => {
//         if (devtools.opened) {
//             // يمكنك إضافة إجراء هنا عند اكتشاف DevTools
//             // مثل إعادة التوجيه أو إخفاء المحتوى
//             console.clear();
//         }
//         devtools.opened = false;
//     }, 1000);
// })();

// // رسالة تحذير في Console
// console.log('%c⚠️ تحذير أمني!', 'color: red; font-size: 30px; font-weight: bold;');
// console.log('%c🛑 Security Warning!', 'color: red; font-size: 30px; font-weight: bold;');
// console.log('%cالدخول غير المصرح به إلى هذا الكود قد يعرضك للمساءلة القانونية', 'color: orange; font-size: 16px;');
// console.log('%cUnauthorized access to this code may expose you to legal liability', 'color: orange; font-size: 16px;');

// ============================================
// التهيئة
// ============================================
renderPortfolio();
renderCertificates();

// Lazy Loading للصور (تحسين الأداء)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}