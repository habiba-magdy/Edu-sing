document.addEventListener('DOMContentLoaded', function () {
    const mobileMenuButton = document.querySelector('.md\\:hidden');
    const mobileMenuLinks = document.querySelectorAll('.md\\:flex a');
    const htmlElement = document.documentElement;

    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', function () {
            const navLinks = document.querySelector('.md\\:flex');
            if (navLinks) {
                navLinks.classList.toggle('hidden');
                navLinks.classList.toggle('flex');
                navLinks.classList.toggle('flex-col');
                navLinks.classList.toggle('absolute');
                navLinks.classList.toggle('top-16');
                navLinks.classList.toggle('left-0');
                navLinks.classList.toggle('right-0');
                navLinks.classList.toggle('bg-blue-900');
                navLinks.classList.toggle('p-4');
                navLinks.classList.toggle('space-y-2');
            }
        });
    }

    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', function () {
            const navLinks = document.querySelector('.md\\:flex');
            if (navLinks) {
                navLinks.classList.add('hidden');
                navLinks.classList.remove('flex');
            }
        });
    });

    // تمرير سلس
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // تغيير اللغة
    const languageToggle = document.getElementById('languageToggle');
    const currentLangDisplay = document.getElementById('currentLangDisplay');
    const translations = {
        ar: {
            pageTitle: "مترجم إشارة المناهج التعليمية",
            navHome: "الرئيسية",
            navFeatures: "المميزات",
            navMethodology: "المنهجية",
            navContact: "اتصل بنا",
            heroTitle: "ترجمة المناهج الدراسية بلغة الإشارة",
            heroSubtitle: "نقدم حلولاً شاملة لترجمة المناهج التعليمية بلغة الإشارة بجودة عالية ودقة علمية",
            heroButton1: "تجربة النظام",
            heroButton2: "تعرف أكثر",
            stat1Text: "درس مكتوب تمت ترجمته",
            stat2Text: "مدرس لغة إشارة معتمد",
            stat3Text: "رضا أولياء الأمور",
            featuresTitle: "مميزات منصتنا",
            feature1Title: "مناهج تعليمية متكاملة",
            feature1Desc: "ترجمة شاملة لجميع المناهج الدراسية المقررة باحترافية عالية ودقة علمية",
            feature2Title: "مترجمون معتمدون",
            feature2Desc: "فريق من المترجمين المؤهلين والمدربين على أعلى المستويات",
            feature3Title: "جودة عالية الفيديو",
            feature3Desc: "إنتاج مرئي بدقة عالية مع إضاءة وتصوير مميزين للحركات اللغوية",
            feature4Title: "تخصيص المحتوى",
            feature4Desc: "إمكانية طلب ترجمة مواد إضافية حسب احتياجات المدرسة أو الطالب",
            feature5Title: "منصة إلكترونية متكاملة",
            feature5Desc: "نظام إدارة التعلم يتيح الوصول للمحتوى المترجم في أي وقت ومن أي مكان",
            feature6Title: "دعم فني مستمر",
            feature6Desc: "فريق دعم فني يعمل على مدار الساعة للإجابة عن الاستفسارات",
            demoTitle: "تعلم وابتكر الحلول مع Edusign",
            demoSubtitle: "نظام متكامل يقدم تجربة تعليمية غنية بلغة الإشارة للمناهج الدراسية المختلفة",
            demoListItem1: "اختيار المنهج الدراسي المطلوب",
            demoListItem2: "تصفح الدروس المترجمة بلغة الإشارة",
            demoListItem3: "إمكانية إعادة مشاهدة أي جزء من الدرس",
            demoListItem4: "تمارين تفاعلية لاختبار الفهم",
            demoButton: "ابدأ التجربة المجانية",
            videoNotSupported: "المتصفح لا يدعم عرض الفيديو.",
            methodologyTitle: "منهجية الترجمة والتدقيق",
            method1Title: "مرحلة التحليل",
            method1Desc: "تحليل المنهج الدراسي وتحديد المفاهيم الأساسية والمصطلحات التقنية",
            method2Title: "مرحلة الترجمة الأولية",
            method2Desc: "ترجمة المحتوى إلى لغة الإشارة مع مراعاة الدقة العلمية والتربوية",
            method3Title: "مرحلة التدقيق اللغوي",
            method3Desc: "تدقيق الترجمة من قبل متخصصين في لغة الإشارة والمنهج التعليمي",
            method4Title: "مرحلة الإنتاج",
            method4Desc: "تصوير الدروس بجودة عالية في استوديوهات متخصصة",
            method5Title: "مرحلة النشر والتقييم",
            method5Desc: "رفع المحتوى على المنصة وجمع التغذية الراجعة والتحسين المستمر",
            teamTitle: "فريقنا المتميز",
            teamMember1Name: "المبرمجة/حبيبة مجدي",
            teamMember1Role: "ليدر فريق العمل",
            teamMember1Desc: "درست في مدرسة We للتكنولوجيا التطبيقية (بقنا)",
            teamMember2Name: "المبرمجة/رحمة محمد",
            teamMember2Role: "مطور واجهات مستخدم",
            teamMember2Desc: "درست في مدرسة We للتكنولوجيا التطبيقية (بقنا)",
            teamMember3Name: "المبرمجة/شروق قرشي",
            teamMember3Role: "مطور واجهات المستخدم",
            teamMember3Desc: "درست في مدرسة We للتكنولوجيا التطبيقية (بقنا)",
            teamMember4Name: "المبرمجة/روان بيومي",
            teamMember4Role: "مطور واجهات مستخدم",
            teamMember4Desc: "درست في مدرسة We للتكنولوجيا التطبيقية (بقنا)",
            teamMember5Name: "المبرمج/عبدالرحمن احمد",
            teamMember5Role: "مطور واجهات مستخدم",
            teamMember5Desc: "درس في مدرسة We للتكنولوجيا التطبيقية (بقنا)",
            contactTitle: "تواصل معنا",
            contactSubtitle: "نحن هنا لمساعدتك في أي استفسار حول خدمات ترجمة المناهج بلغة الإشارة",
            addressTitle: "العنوان",
            addressText: "الرياض، المملكة العربية السعودية",
            phoneTitle: "الهاتف",
            phoneText: "+966 12 345 6789",
            emailTitle: "البريد الإلكتروني",
            emailText: "info@sign-translate.edu",
            followUsTitle: "تابعنا على",
            formNameLabel: "الاسم الكامل",
            formEmailLabel: "البريد الإلكتروني",
            formSubjectLabel: "الموضوع",
            subjectOption1: "استفسار عام",
            subjectOption2: "طلب خدمة ترجمة",
            subjectOption3: "دعم فني",
            subjectOption4: "مقترحات",
            formMessageLabel: "الرسالة",
            formSubmitButton: "إرسال الرسالة",
            footerDesc: "منصة رائدة في مجال ترجمة المناهج التعليمية بلغة الإشارة لتوفير تعليم متكافئ للصم وضعاف السمع",
            footerQuickLinksTitle: "روابط سريعة",
            footerLink1: "الرئيسية",
            footerLink2: "عن المنصة",
            footerLink3: "الأسعار",
            footerLink4: "المدونة",
            footerLink5: "اتصل بنا",
            footerEduMaterialsTitle: "المواد التعليمية",
            eduMaterial1: "المرحلة الابتدائية",
            eduMaterial2: "المرحلة المتوسطة",
            eduMaterial3: "المرحلة الثانوية",
            eduMaterial4: "مواد التعليم العالي",
            eduMaterial5: "المواد التدريبية",
            footerNewsletterTitle: "النشرة البريدية",
            footerNewsletterDesc: "اشترك في نشرتنا البريدية لتصلك آخر التحديثات والعروض",
            newsletterEmailInputPlaceholder: "بريدك الإلكتروني",
            footerCopyright: "© 2023 مترجم إشارة المناهج التعليمية. جميع الحقوق محفوظة.",
            footerTerms: "شروط الخدمة",
            footerPrivacy: "سياسة الخصوصية"
        },
        en: {
            pageTitle: "Educational Curricula Sign Language Translator",
            navHome: "Home",
            navFeatures: "Features",
            navMethodology: "Methodology",
            navContact: "Contact Us",
            heroTitle: "Translating Educational Curricula into Sign Language",
            heroSubtitle: "We provide comprehensive solutions for translating educational curricula into sign language with high quality and scientific accuracy.",
            heroButton1: "Try the System",
            heroButton2: "Learn More",
            stat1Text: "Written lessons translated",
            stat2Text: "Certified sign language instructors",
            stat3Text: "Parent satisfaction",
            featuresTitle: "Our Platform Features",
            feature1Title: "Integrated Educational Curricula",
            feature1Desc: "Comprehensive translation of all prescribed curricula with high professionalism and scientific accuracy.",
            feature2Title: "Certified Translators",
            feature2Desc: "A team of qualified and highly trained translators.",
            feature3Title: "High-Quality Video",
            feature3Desc: "High-definition visual production with excellent lighting and filming for linguistic movements.",
            feature4Title: "Content Customization",
            feature4Desc: "Possibility to request translation of additional materials according to school or student needs.",
            feature5Title: "Integrated Electronic Platform",
            feature5Desc: "A learning management system that allows access to translated content anytime, anywhere.",
            feature6Title: "Continuous Technical Support",
            feature6Desc: "A technical support team available around the clock to answer inquiries.",
            demoTitle: "Learn and Innovate Solutions with Edusign",
            demoSubtitle: "An integrated system that provides a rich educational experience in sign language for various curricula.",
            demoListItem1: "Select the required curriculum",
            demoListItem2: "Browse lessons translated into sign language",
            demoListItem3: "Ability to re-watch any part of the lesson",
            demoListItem4: "Interactive exercises to test understanding",
            demoButton: "Start Free Trial",
            videoNotSupported: "Your browser does not support the video tag.",
            methodologyTitle: "Translation and Auditing Methodology",
            method1Title: "Analysis Phase",
            method1Desc: "Analyzing the curriculum and identifying key concepts and technical terms.",
            method2Title: "Initial Translation Phase",
            method2Desc: "Translating content into sign language, considering scientific and educational accuracy.",
            method3Title: "Linguistic Auditing Phase",
            method3Desc: "Auditing the translation by sign language and educational curriculum specialists.",
            method4Title: "Production Phase",
            method4Desc: "Filming lessons in high quality in specialized studios.",
            method5Title: "Publishing and Evaluation Phase",
            method5Desc: "Uploading content to the platform, collecting feedback, and continuous improvement.",
            teamTitle: "Our Distinguished Team",
            teamMember1Name: "Programmer/Habiba Magdy",
            teamMember1Role: "Team Leader",
            teamMember1Desc: "Studied at We Applied Technology School (Qena)",
            teamMember2Name: "Programmer/Rahma Mohamed",
            teamMember2Role: "User Interface Developer",
            teamMember2Desc: "Studied at We Applied Technology School (Qena)",
            teamMember3Name: "Programmer/Shorouk Quraishi",
            teamMember3Role: "User Interface Developer",
            teamMember3Desc: "Studied at We Applied Technology School (Qena)",
            teamMember4Name: "Programmer/Rawan Bayoumy",
            teamMember4Role: "User Interface Developer",
            teamMember4Desc: "Studied at We Applied Technology School (Qena)",
            teamMember5Name: "Programmer/Abdelrahman Ahmed",
            teamMember5Role: "User Interface Developer",
            teamMember5Desc: "Studied at We Applied Technology School (Qena)",
            contactTitle: "Contact Us",
            contactSubtitle: "We are here to assist you with any inquiries about sign language curriculum translation services.",
            addressTitle: "Address",
            addressText: "Riyadh, Saudi Arabia",
            phoneTitle: "Phone",
            phoneText: "+966 12 345 6789",
            emailTitle: "Email",
            emailText: "info@sign-translate.edu",
            followUsTitle: "Follow Us On",
            formNameLabel: "Full Name",
            formEmailLabel: "Email Address",
            formSubjectLabel: "Subject",
            subjectOption1: "General Inquiry",
            subjectOption2: "Translation Service Request",
            subjectOption3: "Technical Support",
            subjectOption4: "Suggestions",
            formMessageLabel: "Message",
            formSubmitButton: "Send Message",
            footerDesc: "A leading platform in sign language educational curricula translation to provide equitable education for the deaf and hard of hearing.",
            footerQuickLinksTitle: "Quick Links",
            footerLink1: "Home",
            footerLink2: "About Platform",
            footerLink3: "Pricing",
            footerLink4: "Blog",
            footerLink5: "Contact Us",
            footerEduMaterialsTitle: "Educational Materials",
            eduMaterial1: "Primary Stage",
            eduMaterial2: "Intermediate Stage",
            eduMaterial3: "Secondary Stage",
            eduMaterial4: "Higher Education Materials",
            eduMaterial5: "Training Materials",
            footerNewsletterTitle: "Newsletter",
            footerNewsletterDesc: "Subscribe to our newsletter for the latest updates and offers.",
            newsletterEmailInputPlaceholder: "Your Email",
            footerCopyright: "© 2023 Educational Curricula Sign Language Translator. All Rights Reserved.",
            footerTerms: "Terms of Service",
            footerPrivacy: "Privacy Policy"
        }
    };

    let currentLanguage = htmlElement.lang || 'ar';

    function updateContent(lang) {
        const texts = translations[lang];
        if (!texts) return;

        document.getElementById('pageTitle').textContent = texts.pageTitle;
        document.querySelectorAll('.md\\:flex a')[0].textContent = texts.navHome;
        document.querySelectorAll('.md\\:flex a')[1].textContent = texts.navFeatures;
        document.querySelectorAll('.md\\:flex a')[2].textContent = texts.navMethodology;
        document.querySelectorAll('.md\\:flex a')[3].textContent = texts.navContact;

        document.getElementById('heroTitle').textContent = texts.heroTitle;
        document.getElementById('heroSubtitle').textContent = texts.heroSubtitle;
        document.getElementById('heroButton1').textContent = texts.heroButton1;
        document.getElementById('heroButton2').textContent = texts.heroButton2;

        document.getElementById('stat1Text').textContent = texts.stat1Text;
        document.getElementById('stat2Text').textContent = texts.stat2Text;
        document.getElementById('stat3Text').textContent = texts.stat3Text;

        document.getElementById('featuresTitle').textContent = texts.featuresTitle;
        document.getElementById('feature1Title').textContent = texts.feature1Title;
        document.getElementById('feature1Desc').textContent = texts.feature1Desc;
        document.getElementById('feature2Title').textContent = texts.feature2Title;
        document.getElementById('feature2Desc').textContent = texts.feature2Desc;
        document.getElementById('feature3Title').textContent = texts.feature3Title;
        document.getElementById('feature3Desc').textContent = texts.feature3Desc;
        document.getElementById('feature4Title').textContent = texts.feature4Title;
        document.getElementById('feature4Desc').textContent = texts.feature4Desc;
        document.getElementById('feature5Title').textContent = texts.feature5Title;
        document.getElementById('feature5Desc').textContent = texts.feature5Desc;
        document.getElementById('feature6Title').textContent = texts.feature6Title;
        document.getElementById('feature6Desc').textContent = texts.feature6Desc;

        document.getElementById('demoTitle').textContent = texts.demoTitle;
        document.getElementById('demoSubtitle').textContent = texts.demoSubtitle;
        document.getElementById('demoListItem1').textContent = texts.demoListItem1;
        document.getElementById('demoListItem2').textContent = texts.demoListItem2;
        document.getElementById('demoListItem3').textContent = texts.demoListItem3;
        document.getElementById('demoListItem4').textContent = texts.demoListItem4;
        document.getElementById('demoButton').textContent = texts.demoButton;

        document.getElementById('methodologyTitle').textContent = texts.methodologyTitle;
        document.getElementById('method1Title').textContent = texts.method1Title;
        document.getElementById('method1Desc').textContent = texts.method1Desc;
        document.getElementById('method2Title').textContent = texts.method2Title;
        document.getElementById('method2Desc').textContent = texts.method2Desc;
        document.getElementById('method3Title').textContent = texts.method3Title;
        document.getElementById('method3Desc').textContent = texts.method3Desc;
        document.getElementById('method4Title').textContent = texts.method4Title;
        document.getElementById('method4Desc').textContent = texts.method4Desc;
        document.getElementById('method5Title').textContent = texts.method5Title;
        document.getElementById('method5Desc').textContent = texts.method5Desc;

        document.getElementById('teamTitle').textContent = texts.teamTitle;
        document.getElementById('teamMember1Name').textContent = texts.teamMember1Name;
        document.getElementById('teamMember1Role').textContent = texts.teamMember1Role;
        document.getElementById('teamMember1Desc').textContent = texts.teamMember1Desc;
        document.getElementById('teamMember2Name').textContent = texts.teamMember2Name;
        document.getElementById('teamMember2Role').textContent = texts.teamMember2Role;
        document.getElementById('teamMember2Desc').textContent = texts.teamMember2Desc;
        document.getElementById('teamMember3Name').textContent = texts.teamMember3Name;
        document.getElementById('teamMember3Role').textContent = texts.teamMember3Role;
        document.getElementById('teamMember3Desc').textContent = texts.teamMember3Desc;
        document.getElementById('teamMember4Name').textContent = texts.teamMember4Name;
        document.getElementById('teamMember4Role').textContent = texts.teamMember4Role;
        document.getElementById('teamMember4Desc').textContent = texts.teamMember4Desc;
        document.getElementById('teamMember5Name').textContent = texts.teamMember5Name;
        document.getElementById('teamMember5Role').textContent = texts.teamMember5Role;
        document.getElementById('teamMember5Desc').textContent = texts.teamMember5Desc;

        document.getElementById('contactTitle').textContent = texts.contactTitle;
        document.getElementById('contactSubtitle').textContent = texts.contactSubtitle;
        document.getElementById('addressTitle').textContent = texts.addressTitle;
        document.getElementById('addressText').textContent = texts.addressText;
        document.getElementById('phoneTitle').textContent = texts.phoneTitle;
        document.getElementById('phoneText').textContent = texts.phoneText;
        document.getElementById('emailTitle').textContent = texts.emailTitle;
        document.getElementById('emailText').textContent = texts.emailText;
        document.getElementById('followUsTitle').textContent = texts.followUsTitle;
        document.getElementById('formNameLabel').textContent = texts.formNameLabel;
        document.getElementById('formEmailLabel').textContent = texts.formEmailLabel;
        document.getElementById('formSubjectLabel').textContent = texts.formSubjectLabel;
        document.getElementById('subjectOption1').textContent = texts.subjectOption1;
        document.getElementById('subjectOption2').textContent = texts.subjectOption2;
        document.getElementById('subjectOption3').textContent = texts.subjectOption3;
        document.getElementById('subjectOption4').textContent = texts.subjectOption4;
        document.getElementById('formMessageLabel').textContent = texts.formMessageLabel;
        document.getElementById('formSubmitButton').textContent = texts.formSubmitButton;

        document.getElementById('footerDesc').textContent = texts.footerDesc;
        document.getElementById('footerQuickLinksTitle').textContent = texts.footerQuickLinksTitle;
        document.getElementById('footerLink1').textContent = texts.footerLink1;
        document.getElementById('footerLink2').textContent = texts.footerLink2;
        document.getElementById('footerLink3').textContent = texts.footerLink3;
        document.getElementById('footerLink4').textContent = texts.footerLink4;
        document.getElementById('footerLink5').textContent = texts.footerLink5;
        document.getElementById('footerEduMaterialsTitle').textContent = texts.footerEduMaterialsTitle;
        document.getElementById('eduMaterial1').textContent = texts.eduMaterial1;
        document.getElementById('eduMaterial2').textContent = texts.eduMaterial2;
        document.getElementById('eduMaterial3').textContent = texts.eduMaterial3;
        document.getElementById('eduMaterial4').textContent = texts.eduMaterial4;
        document.getElementById('eduMaterial5').textContent = texts.eduMaterial5;
        document.getElementById('footerNewsletterTitle').textContent = texts.footerNewsletterTitle;
        document.getElementById('footerNewsletterDesc').textContent = texts.footerNewsletterDesc;
        document.getElementById('newsletterEmailInput').placeholder = texts.newsletterEmailInputPlaceholder;
        document.getElementById('footerCopyright').textContent = texts.footerCopyright;
        document.getElementById('footerTerms').textContent = texts.footerTerms;
        document.getElementById('footerPrivacy').textContent = texts.footerPrivacy;

        htmlElement.lang = lang;
        htmlElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
        currentLangDisplay.textContent = (lang === 'ar') ? 'EN' : 'AR';
    }

    updateContent(currentLanguage);

    languageToggle.addEventListener('click', function () {
        currentLanguage = (currentLanguage === 'ar') ? 'en' : 'ar';
        updateContent(currentLanguage);
    });
});
        // زر تبديل الوضع الليلي
        document.getElementById('toggleDark').onclick = function () {
            document.body.classList.toggle('dark-mode');
            if (document.body.classList.contains('dark-mode')) {
                this.innerHTML = '<i class="fas fa-sun"></i><span class="hidden md:inline"></span>';
            } else {
                this.innerHTML = '<i class="fas fa-moon"></i><span class="hidden md:inline"></span>';
            }
        };