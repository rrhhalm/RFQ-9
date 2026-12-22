/* =========================================================
   RFQ-9 | MEDICAL RFQ — Application Logic (Production Grade)
   ========================================================= */

const STORAGE_KEY = 'rfq9_medical_system_v3';

// بيانات دخول المشرف الافتراضية
const DEFAULT_ADMIN = {
    username: 'admin',
    password: 'RFQ9@Medical2026',
    displayName: 'إدارة مجموعة MEDICAL RFQ'
};

// إعدادات الدفع عبر STC Pay
const STC_PAY_NUMBER = '+966 53 953 3854';
const STC_PAY_NUMBER_RAW = '+966539533854';

// قائمة أشهر دول العالم والعالم العربي مع مفاتيح الاتصال
const COUNTRIES = [
    { ar: 'السعودية', en: 'Saudi Arabia', code: '+966', flag: '🇸🇦', len: 9, hint: 'أدخل 9 أرقام للسعودية تبدأ بـ 5 (مثال: 501234567)' },
    { ar: 'عُمان', en: 'Oman', code: '+968', flag: '🇴🇲', len: 8, hint: 'أدخل 8 أرقام لعُمان تبدأ بـ 7 أو 9 (مثال: 92123456)' },
    { ar: 'الإمارات', en: 'United Arab Emirates', code: '+971', flag: '🇦🇪', len: 9, hint: 'أدخل رقم الهاتف (مثال: 501234567)' },
    { ar: 'الكويت', en: 'Kuwait', code: '+965', flag: '🇰🇼', len: 8, hint: 'أدخل 8 أرقام للكويت (مثال: 50123456)' },
    { ar: 'قطر', en: 'Qatar', code: '+974', flag: '🇶🇦', len: 8, hint: 'أدخل 8 أرقام لقطر (مثال: 33123456)' },
    { ar: 'البحرين', en: 'Bahrain', code: '+973', flag: '🇧🇭', len: 8, hint: 'أدخل 8 أرقام للبحرين (مثال: 33123456)' },
    { ar: 'مصر', en: 'Egypt', code: '+20', flag: '🇪🇬', len: 10, hint: 'أدخل 10 أرقام لمصر (مثال: 1001234567)' },
    { ar: 'الأردن', en: 'Jordan', code: '+962', flag: '🇯🇴', len: 9, hint: 'أدخل 9 أرقام للأردن (مثال: 791234567)' },
    { ar: 'لبنان', en: 'Lebanon', code: '+961', flag: '🇱🇧', len: 8, hint: 'أدخل 8 أرقام للبنان (مثال: 71123456)' },
    { ar: 'العراق', en: 'Iraq', code: '+964', flag: '🇮🇶', len: 10, hint: 'أدخل 10 أرقام للعراق (مثال: 7901234567)' },
    { ar: 'سوريا', en: 'Syria', code: '+963', flag: '🇸🇾', len: 9, hint: 'أدخل 9 أرقام لسوريا (مثال: 944123456)' },
    { ar: 'اليمن', en: 'Yemen', code: '+967', flag: '🇾🇪', len: 9, hint: 'أدخل 9 أرقام لليمن (مثال: 712345678)' },
    { ar: 'فلسطين', en: 'Palestine', code: '+970', flag: '🇵🇸', len: 9, hint: 'أدخل 9 أرقام لفلسطين (مثال: 591234567)' },
    { ar: 'السودان', en: 'Sudan', code: '+249', flag: '🇸🇩', len: 9, hint: 'أدخل 9 أرقام للسودان (مثال: 912345678)' },
    { ar: 'ليبيا', en: 'Libya', code: '+218', flag: '🇱🇾', len: 9, hint: 'أدخل 9 أرقام لليبيا (مثال: 911234567)' },
    { ar: 'تونس', en: 'Tunisia', code: '+216', flag: '🇹🇳', len: 8, hint: 'أدخل 8 أرقام لتونس (مثال: 20123456)' },
    { ar: 'الجزائر', en: 'Algeria', code: '+213', flag: '🇩🇿', len: 9, hint: 'أدخل 9 أرقام للجزائر (مثال: 551234567)' },
    { ar: 'المغرب', en: 'Morocco', code: '+212', flag: '🇲🇦', len: 9, hint: 'أدخل 9 أرقام للمغرب (مثال: 612345678)' },
    { ar: 'موريتانيا', en: 'Mauritania', code: '+222', flag: '🇲🇷', len: 8, hint: 'أدخل 8 أرقام لموريتانيا' },
    { ar: 'الصومال', en: 'Somalia', code: '+252', flag: '🇸🇴', len: 8, hint: 'أدخل 8 أرقام للصومال' },
    { ar: 'جيبوتي', en: 'Djibouti', code: '+253', flag: '🇩🇯', len: 8, hint: 'أدخل 8 أرقام لجيبوتي' },
    { ar: 'تركيا', en: 'Turkey', code: '+90', flag: '🇹🇷', len: 10, hint: 'أدخل 10 أرقام لتركيا (مثال: 5012345678)' },
    { ar: 'الولايات المتحدة', en: 'United States', code: '+1', flag: '🇺🇸', len: 10, hint: 'أدخل 10 أرقام (مثال: 2025550123)' },
    { ar: 'كندا', en: 'Canada', code: '+1', flag: '🇨🇦', len: 10, hint: 'أدخل 10 أرقام' },
    { ar: 'المملكة المتحدة', en: 'United Kingdom', code: '+44', flag: '🇬🇧', len: 10, hint: 'أدخل 10 أرقام (مثال: 7123456789)' },
    { ar: 'فرنسا', en: 'France', code: '+33', flag: '🇫🇷', len: 9, hint: 'أدخل 9 أرقام' },
    { ar: 'ألمانيا', en: 'Germany', code: '+49', flag: '🇩🇪', len: 10, hint: 'أدخل 10 أرقام' },
    { ar: 'إيطاليا', en: 'Italy', code: '+39', flag: '🇮🇹', len: 10, hint: 'أدخل 10 أرقام' },
    { ar: 'إسبانيا', en: 'Spain', code: '+34', flag: '🇪🇸', len: 9, hint: 'أدخل 9 أرقام' },
    { ar: 'هولندا', en: 'Netherlands', code: '+31', flag: '🇳🇱', len: 9, hint: 'أدخل 9 أرقام' },
    { ar: 'سويسرا', en: 'Switzerland', code: '+41', flag: '🇨🇭', len: 9, hint: 'أدخل 9 أرقام' },
    { ar: 'السويد', en: 'Sweden', code: '+46', flag: '🇸🇪', len: 9, hint: 'أدخل 9 أرقام' },
    { ar: 'النرويج', en: 'Norway', code: '+47', flag: '🇳🇴', len: 8, hint: 'أدخل 8 أرقام' },
    { ar: 'الدنمارك', en: 'Denmark', code: '+45', flag: '🇩🇰', len: 8, hint: 'أدخل 8 أرقام' },
    { ar: 'بلجيكا', en: 'Belgium', code: '+32', flag: '🇧🇪', len: 9, hint: 'أدخل 9 أرقام' },
    { ar: 'النمسا', en: 'Austria', code: '+43', flag: '🇦🇹', len: 10, hint: 'أدخل 10 أرقام' },
    { ar: 'روسيا', en: 'Russia', code: '+7', flag: '🇷🇺', len: 10, hint: 'أدخل 10 أرقام' },
    { ar: 'الصين', en: 'China', code: '+86', flag: '🇨🇳', len: 11, hint: 'أدخل 11 رقماً' },
    { ar: 'اليابان', en: 'Japan', code: '+81', flag: '🇯🇵', len: 10, hint: 'أدخل 10 أرقام' },
    { ar: 'كوريا الجنوبية', en: 'South Korea', code: '+82', flag: '🇰🇷', len: 10, hint: 'أدخل 10 أرقام' },
    { ar: 'الهند', en: 'India', code: '+91', flag: '🇮🇳', len: 10, hint: 'أدخل 10 أرقام' },
    { ar: 'باكستان', en: 'Pakistan', code: '+92', flag: '🇵🇰', len: 10, hint: 'أدخل 10 أرقام' },
    { ar: 'بنغلاديش', en: 'Bangladesh', code: '+880', flag: '🇧🇩', len: 10, hint: 'أدخل 10 أرقام' },
    { ar: 'إندونيسيا', en: 'Indonesia', code: '+62', flag: '🇮🇩', len: 11, hint: 'أدخل 11 رقماً' },
    { ar: 'ماليزيا', en: 'Malaysia', code: '+60', flag: '🇲🇾', len: 9, hint: 'أدخل 9 أرقام' },
    { ar: 'سنغافورة', en: 'Singapore', code: '+65', flag: '🇸🇬', len: 8, hint: 'أدخل 8 أرقام' },
    { ar: 'الفلبين', en: 'Philippines', code: '+63', flag: '🇵🇭', len: 10, hint: 'أدخل 10 أرقام' },
    { ar: 'تايلاند', en: 'Thailand', code: '+66', flag: '🇹🇭', len: 9, hint: 'أدخل 9 أرقام' },
    { ar: 'أستراليا', en: 'Australia', code: '+61', flag: '🇦🇺', len: 9, hint: 'أدخل 9 أرقام' },
    { ar: 'نيوزيلندا', en: 'New Zealand', code: '+64', flag: '🇳🇿', len: 9, hint: 'أدخل 9 أرقام' },
    { ar: 'البرازيل', en: 'Brazil', code: '+55', flag: '🇧🇷', len: 11, hint: 'أدخل 11 رقماً' },
    { ar: 'جنوب أفريقيا', en: 'South Africa', code: '+27', flag: '🇿🇦', len: 9, hint: 'أدخل 9 أرقام' },
    { ar: 'نيجيريا', en: 'Nigeria', code: '+234', flag: '🇳🇬', len: 10, hint: 'أدخل 10 أرقام' },
    { ar: 'كينيا', en: 'Kenya', code: '+254', flag: '🇰🇪', len: 9, hint: 'أدخل 9 أرقام' }
];

// ================= حالة التطبيق =================
let state = loadState();
let selectedCountryCode = '+966';
let tempUploadedImage = null;
let tempReceiptImage = null;
let generatedOtp = null;
let otpTarget = null;
let otpExpiryTimer = null;

function getEmptyState() {
    return {
        admin: { ...DEFAULT_ADMIN },
        currentUser: null,
        currentView: 'login',
        previousView: 'home',
        adminTab: 'pending',
        users: [],
        requests: [],
        payments: [],
        loginLogs: [],
        notifications: []
    };
}

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (!parsed.admin) parsed.admin = { ...DEFAULT_ADMIN };
            return { ...getEmptyState(), ...parsed };
        }
    } catch (e) {
        console.error('خطأ في قراءة البيانات:', e);
    }
    return getEmptyState();
}

function saveState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
        showToast('مساحة التخزين ممتلئة، يرجى استخدام صور أصغر حجماً.', 'error');
    }
    updateHeaderUI();
}

// ================= أدوات مساعدة =================
function getGregorianDate() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function getGregorianDateTime() {
    const now = new Date();
    return `${getGregorianDate()} ${now.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}`;
}

function getCountryByCode(code) {
    return COUNTRIES.find(c => c.code === code) || COUNTRIES[0];
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const colors = {
        success: 'bg-emerald-600 border-emerald-400 text-white',
        error: 'bg-rfq-red border-red-300 text-white',
        info: 'bg-rfq-slate border-rfq-sky text-white'
    };
    const el = document.createElement('div');
    el.className = `pointer-events-auto flex items-center gap-2 px-4 py-3 rounded-2xl shadow-xl border-2 text-sm font-bold transition-all duration-300 ${colors[type] || colors.info}`;
    el.innerHTML = `<i data-lucide="${type === 'error' ? 'alert-circle' : 'check-circle-2'}" class="w-5 h-5 shrink-0"></i><span>${message}</span>`;
    container.appendChild(el);
    lucide.createIcons();
    setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(10px)';
        setTimeout(() => el.remove(), 300);
    }, 3800);
}

// ================= قائمة الدول القابلة للبحث =================
function renderCountryList(filterText = '') {
    const container = document.getElementById('country-list-container');
    if (!container) return;

    const q = filterText.trim().toLowerCase();
    const filtered = COUNTRIES.filter(c =>
        !q ||
        c.ar.toLowerCase().includes(q) ||
        c.en.toLowerCase().includes(q) ||
        c.code.includes(q)
    );

    if (filtered.length === 0) {
        container.innerHTML = `<div class="p-4 text-center text-xs font-bold text-slate-400">لا توجد دولة مطابقة لبحثك</div>`;
        return;
    }

    container.innerHTML = filtered.map(c => `
        <button type="button" onclick="selectCountry('${c.code}', '${c.ar}')"
                class="country-item w-full flex items-center justify-between px-3.5 py-2.5 text-right font-bold text-sm ${c.code === selectedCountryCode ? 'bg-sky-50 text-rfq-blue' : 'text-rfq-slate'}">
            <div class="flex items-center gap-2.5">
                <span class="text-xl">${c.flag}</span>
                <span>${c.ar}</span>
                <span class="text-xs text-slate-400 font-semibold">${c.en}</span>
            </div>
            <span class="text-xs font-extrabold text-rfq-blue bg-slate-100 px-2 py-1 rounded-lg border border-slate-200" dir="ltr">${c.code}</span>
        </button>
    `).join('');
}

function toggleCountryDropdown() {
    const panel = document.getElementById('country-dropdown-panel');
    if (!panel) return;
    const willOpen = panel.classList.contains('hidden');
    panel.classList.toggle('hidden');
    if (willOpen) {
        renderCountryList('');
        const search = document.getElementById('country-search-input');
        search.value = '';
        document.getElementById('country-search-clear').classList.add('hidden');
        setTimeout(() => search.focus(), 50);
    }
}

function filterCountries(value) {
    const clearBtn = document.getElementById('country-search-clear');
    if (value.trim()) clearBtn.classList.remove('hidden');
    else clearBtn.classList.add('hidden');
    renderCountryList(value);
}

function clearCountrySearch() {
    const input = document.getElementById('country-search-input');
    input.value = '';
    document.getElementById('country-search-clear').classList.add('hidden');
    renderCountryList('');
    input.focus();
}

function selectCountry(code, nameAr) {
    selectedCountryCode = code;
    const country = getCountryByCode(code);

    // تحديث الزر المعروض
    document.getElementById('country-selected-display').innerHTML = `
        <span class="text-xl">${country.flag}</span>
        <span>${nameAr || country.ar}</span>
        <span class="text-xs text-rfq-blue font-extrabold" dir="ltr">(${country.code})</span>
    `;

    document.getElementById('selected-code-display').textContent = country.code;
    const input = document.getElementById('unified-input');
    const hint = document.getElementById('input-hint');

    if (country.len) input.maxLength = country.len;
    else input.maxLength = 15;

    input.placeholder = country.code === '+966' ? '5XXXXXXXX' : country.code === '+968' ? '9XXXXXXX' : 'Enter phone number';
    hint.textContent = country.hint;

    document.getElementById('country-dropdown-panel').classList.add('hidden');
    renderCountryList('');
}

// ================= محتوى شروط وأحكام المجموعة =================
function populateTermsContent() {
    const container = document.getElementById('terms-dropdown-content');
    if (!container) return;

    container.innerHTML = `
        <div class="bg-sky-50 border border-sky-200 rounded-xl p-3 text-rfq-blue font-bold text-xs sm:text-sm">
            <div class="font-black text-sm sm:text-base mb-1">MEDICAL RFQ</div>
            <p>مجموعة تختص بطلبات واستشارات المستشفيات والعيادات والشركات والمعارض والمصانع الطبية</p>
        </div>

        <div class="font-black text-rfq-slate text-xs sm:text-sm pt-1">شروط وأحكام المجموعة:</div>

        <div class="term-item text-xs sm:text-sm">
            <strong>1️⃣</strong> قبول انضمامكم للمجموعة يعني كلياً موافقتكم على جميع الشروط بما فيها أحقية مشرفي المجموعة بالإزالة ولا يحق المطالبة بأي تعويضات مترتبة عن ذلك.
        </div>

        <div class="term-item text-xs sm:text-sm">
            <strong>2️⃣</strong> يمنع نشر روابط قروبات الواتساب أو التلقرام أو أخرى.
        </div>

        <div class="term-item text-xs sm:text-sm">
            <strong>3️⃣</strong> عند عرض أي منتج طبي نرجو إرفاق ما يثبت من فسح وموافقات وتراخيص سارية من SFDA.
        </div>

        <div class="term-item text-xs sm:text-sm">
            <strong>4️⃣</strong> إدارة المجموعة غير مسؤولة عن أي تعاملات تجارية وتحويلات مالية.
        </div>

        <div class="term-warning text-xs sm:text-sm">
            <strong>5️⃣</strong> يمنع منعاً باتاً عرض أو طلب الأدوية المقننة والمقيدة نهائياً (التي تحتاج وصفة طبية).
        </div>

        <div class="term-item text-xs sm:text-sm">
            <strong>6️⃣</strong> يمنع نشر أي رسالة أو صور أو فيديو أو سيرة ذاتية تحمل أرقاماً لا تخصك أنت. ممنوع نشر أرقام المشرفين خارج المجموعة.
        </div>

        <div class="term-item text-xs sm:text-sm">
            كل عضو يشارك يتحمل مسؤولية ما ينشر وتبعاته مسؤولية كاملة، ويجب عليه المصداقية والموثوقية والترخيص.
        </div>

        <div class="bg-slate-100 border border-slate-300 rounded-xl p-3 text-xs text-slate-700 leading-relaxed">
            <div class="font-black text-rfq-slate mb-1">إخلاء المسؤولية:</div>
            <p>إدارة المجموعة ليست مسؤولة عن أية علاقة أو معاملة تجارية أو مالية تنشأ بين الأعضاء، وليس من شأنها اقتراح مثل هذه المعاملات أو التدخل فيها أو تقديم أية ضمانات بخصوصها.</p>
            <p class="mt-2">عند التعامل مع أي طرف اتخذ الاحتياطات لضمان حقوقك، وإذا حصل نزاع يمكنك اللجوء إلى الجهات المختصة، ولكن لا تستخدم المجموعة وسيلة لتصفية الحسابات.</p>
            <div class="mt-2 font-black text-rfq-blue text-left">إدارة المجموعة •••</div>
        </div>
    `;
}

function toggleTermsDropdown(forceOpen = false) {
    const panel = document.getElementById('terms-dropdown-panel');
    if (!panel) return;
    if (forceOpen) panel.classList.remove('hidden');
    else panel.classList.toggle('hidden');
    lucide.createIcons();
}

// إغلاق القوائم المنسدلة عند النقر خارجها
document.addEventListener('click', (e) => {
    const termsDropdown = document.getElementById('member-terms-dropdown');
    const termsPanel = document.getElementById('terms-dropdown-panel');
    if (termsDropdown && termsPanel && !termsDropdown.contains(e.target)) {
        termsPanel.classList.add('hidden');
    }

    const countryWrapper = document.getElementById('country-dropdown-wrapper');
    const countryPanel = document.getElementById('country-dropdown-panel');
    if (countryWrapper && countryPanel && !countryWrapper.contains(e.target)) {
        countryPanel.classList.add('hidden');
    }
});

// ================= التنقل =================
function navigateTo(view) {
    if (!state.currentUser && view !== 'login') view = 'login';
    if (state.currentUser && state.currentUser.role === 'admin' && view !== 'admin') view = 'admin';
    if (state.currentUser && state.currentUser.role === 'member' && view === 'admin') view = 'home';

    if (view !== 'admin') state.previousView = view;
    state.currentView = view;

    document.querySelectorAll('.page-view').forEach(sec => sec.classList.add('hidden'));
    const target = document.getElementById(`view-${view}`);
    if (target) target.classList.remove('hidden');

    updateHeaderUI();

    if (view === 'home') renderHomeStatus();
    if (view === 'join-options') renderJoinOptions();
    if (view === 'paid-flow') renderPaidFlow();
    if (view === 'waitlist-flow') renderWaitlistFlow();
    if (view === 'admin') renderAdminPanel();

    window.scrollTo({ top: 0, behavior: 'smooth' });
    lucide.createIcons();
}

function handleBrandClick() {
    if (!state.currentUser) navigateTo('login');
    else if (state.currentUser.role === 'admin') navigateTo('admin');
    else navigateTo('home');
}

function updateHeaderUI() {
    const userBadge = document.getElementById('user-badge');
    const termsDropdown = document.getElementById('member-terms-dropdown');
    const adminReturnBtn = document.getElementById('admin-panel-return-btn');

    if (!state.currentUser) {
        userBadge.classList.add('hidden');
        userBadge.classList.remove('flex');
        termsDropdown.classList.add('hidden');
        adminReturnBtn.classList.add('hidden');
        adminReturnBtn.classList.remove('flex');
    } else if (state.currentUser.role === 'admin') {
        userBadge.classList.remove('hidden');
        userBadge.classList.add('flex');
        document.getElementById('header-user-flag').textContent = '🛡️';
        document.getElementById('header-user-name').textContent = state.currentUser.username;

        termsDropdown.classList.add('hidden');
        adminReturnBtn.classList.remove('hidden');
        adminReturnBtn.classList.add('flex');
    } else {
        userBadge.classList.remove('hidden');
        userBadge.classList.add('flex');
        const country = getCountryByCode(state.currentUser.countryCode);
        document.getElementById('header-user-flag').textContent = country.flag;
        document.getElementById('header-user-name').textContent = `${state.currentUser.countryCode} ${state.currentUser.phone}`;

        termsDropdown.classList.remove('hidden');
        adminReturnBtn.classList.add('hidden');
        adminReturnBtn.classList.remove('flex');
    }
}

// ================= الدخول الموحد =================
function handleUnifiedInput(value) {
    const trimmed = value.trim();
    const hasLetters = /[a-zA-Z\u0600-\u06FF_]/.test(trimmed);

    const phoneModeBox = document.getElementById('phone-mode-box');
    const codeDisplay = document.getElementById('selected-code-display');
    const adminPasswordBox = document.getElementById('admin-password-box');
    const btnSendOtp = document.getElementById('btn-send-otp');
    const btnAdminLogin = document.getElementById('btn-admin-login');
    const otpStep = document.getElementById('login-step-otp');
    const errorEl = document.getElementById('input-error');

    errorEl.classList.add('hidden');
    otpStep.classList.add('hidden');

    if (hasLetters) {
        phoneModeBox.classList.add('hidden');
        codeDisplay.classList.add('hidden');
        btnSendOtp.classList.add('hidden');
        adminPasswordBox.classList.remove('hidden');
        btnAdminLogin.classList.remove('hidden');
        btnAdminLogin.classList.add('flex');
    } else {
        phoneModeBox.classList.remove('hidden');
        codeDisplay.classList.remove('hidden');
        btnSendOtp.classList.remove('hidden');
        adminPasswordBox.classList.add('hidden');
        btnAdminLogin.classList.add('hidden');
        btnAdminLogin.classList.remove('flex');
    }
    lucide.createIcons();
}

function togglePasswordVisibility() {
    const input = document.getElementById('admin-password-input');
    input.type = input.type === 'password' ? 'text' : 'password';
}

function loginAsAdmin() {
    const username = document.getElementById('unified-input').value.trim();
    const password = document.getElementById('admin-password-input').value;

    if (!username || !password) {
        showToast('يرجى إدخال اسم المستخدم وكلمة المرور', 'error');
        return;
    }

    if (username !== state.admin.username || password !== state.admin.password) {
        showToast('بيانات الدخول الإدارية غير صحيحة', 'error');
        return;
    }

    state.loginLogs.unshift({
        id: 'LOG-' + Date.now(),
        role: 'admin',
        identity: username,
        countryCode: '-',
        phone: username,
        date: getGregorianDateTime()
    });

    state.currentUser = { role: 'admin', username: state.admin.username };
    saveState();
    showToast('مرحباً بك في لوحة تحكم المشرف', 'success');
    document.getElementById('admin-password-input').value = '';
    navigateTo('admin');
}

function sendOTP() {
    const raw = document.getElementById('unified-input').value.trim().replace(/\D/g, '');
    const err = document.getElementById('input-error');
    const country = getCountryByCode(selectedCountryCode);
    const requiredLen = country.len || 8;

    if (raw.length < 6) {
        err.textContent = `يرجى إدخال رقم هاتف صحيح (${requiredLen} أرقام)`;
        err.classList.remove('hidden');
        return;
    }

    if (selectedCountryCode === '+966' && !/^5\d{8}$/.test(raw)) {
        err.textContent = 'رقم السعودية يجب أن يبدأ بالرقم 5 ويتكون من 9 أرقام';
        err.classList.remove('hidden');
        return;
    }

    if (selectedCountryCode === '+968' && !/^[79]\d{7}$/.test(raw)) {
        err.textContent = 'رقم عُمان يجب أن يبدأ بـ 7 أو 9 ويتكون من 8 أرقام';
        err.classList.remove('hidden');
        return;
    }

    if (country.len && raw.length !== country.len && selectedCountryCode !== '+966' && selectedCountryCode !== '+968') {
        // السماح بالأرقام المعقولة في حال عدم التطابق التام لبعض الدول
        if (raw.length < 7 || raw.length > 14) {
            err.textContent = `يرجى إدخال رقم هاتف صحيح`;
            err.classList.remove('hidden');
            return;
        }
    }

    err.classList.add('hidden');
    otpTarget = { countryCode: selectedCountryCode, phone: raw };

    generatedOtp = String(Math.floor(1000 + Math.random() * 9000));

    document.getElementById('sms-otp-code').textContent = generatedOtp;
    document.getElementById('sms-popup').classList.remove('hidden');

    document.getElementById('otp-phone-display').textContent = `${selectedCountryCode} ${raw}`;
    document.getElementById('otp-input').value = '';
    document.getElementById('login-step-otp').classList.remove('hidden');
    document.getElementById('otp-input').focus();

    lucide.createIcons();

    if (otpExpiryTimer) clearTimeout(otpExpiryTimer);
    otpExpiryTimer = setTimeout(() => {
        generatedOtp = null;
        closeSmsPopup();
    }, 5 * 60 * 1000);

    showToast('تم إرسال رمز التحقق عبر واتساب / SMS', 'info');
}

function closeSmsPopup() {
    document.getElementById('sms-popup').classList.add('hidden');
}

function copyOtpCode() {
    if (generatedOtp) {
        navigator.clipboard?.writeText(generatedOtp);
        showToast('تم نسخ رمز التحقق', 'success');
    }
}

function cancelOtpStep() {
    document.getElementById('login-step-otp').classList.add('hidden');
    generatedOtp = null;
    closeSmsPopup();
}

function verifyOTP() {
    const entered = document.getElementById('otp-input').value.trim();
    if (!generatedOtp || entered !== generatedOtp) {
        showToast('رمز التحقق غير صحيح أو انتهت صلاحيته', 'error');
        return;
    }

    const { countryCode, phone } = otpTarget;

    let user = state.users.find(u => u.countryCode === countryCode && u.phone === phone);
    if (!user) {
        user = {
            id: 'USR-' + Date.now(),
            countryCode,
            phone,
            createdAt: getGregorianDate(),
            lastLogin: getGregorianDateTime()
        };
        state.users.unshift(user);
    } else {
        user.lastLogin = getGregorianDateTime();
    }

    state.loginLogs.unshift({
        id: 'LOG-' + Date.now(),
        role: 'member',
        userId: user.id,
        identity: `${countryCode} ${phone}`,
        countryCode,
        phone,
        date: getGregorianDateTime()
    });

    generatedOtp = null;
    closeSmsPopup();
    cancelOtpStep();

    state.currentUser = {
        role: 'member',
        userId: user.id,
        countryCode: user.countryCode,
        phone: user.phone
    };
    saveState();
    showToast('تم تسجيل الدخول بنجاح', 'success');
    navigateTo('home');
}

function logout() {
    state.currentUser = null;
    tempUploadedImage = null;
    tempReceiptImage = null;
    saveState();

    document.getElementById('unified-input').value = '';
    document.getElementById('admin-password-input').value = '';
    handleUnifiedInput('');

    navigateTo('login');
    showToast('تم تسجيل الخروج بنجاح', 'info');
}

// ================= الصفحة الرئيسية والطلبات =================
function getUserRequest(typeFilter = null) {
    if (!state.currentUser || state.currentUser.role !== 'member') return null;
    return state.requests.find(r =>
        r.phone === state.currentUser.phone &&
        r.countryCode === state.currentUser.countryCode &&
        (!typeFilter || r.type === typeFilter)
    );
}

function renderHomeStatus() {
    const card = document.getElementById('home-status-card');
    const req = getUserRequest();
    if (!req) {
        card.classList.add('hidden');
        return;
    }

    const statusMap = {
        pending_card: {
            label: 'بانتظار مراجعة المشرف للبزنس كارد',
            style: 'bg-amber-50 border-amber-300 text-amber-900',
            target: req.type === 'paid' ? 'paid-flow' : 'waitlist-flow'
        },
        awaiting_payment: {
            label: 'تمت الموافقة على البزنس كارد! يرجى تحويل 50 ر.س عبر STC Pay وإرفاق الإيصال',
            style: 'bg-sky-50 border-rfq-cyan text-rfq-blue',
            target: 'paid-flow'
        },
        pending_payment_verify: {
            label: 'تم إرسال إيصال STC Pay — بانتظار تحقق المشرف',
            style: 'bg-amber-50 border-amber-300 text-amber-900',
            target: 'paid-flow'
        },
        paid: {
            label: 'تم تأكيد الدفع بنجاح — بانتظار الإضافة للمجموعة',
            style: 'bg-emerald-50 border-emerald-400 text-emerald-900',
            target: 'paid-flow'
        },
        in_waitlist: {
            label: 'أنت في قائمة الانتظار — سيتم إضافتك حسب الدور عند توفر مقعد',
            style: 'bg-emerald-50 border-emerald-400 text-emerald-900',
            target: 'waitlist-flow'
        },
        added: {
            label: 'تمت إضافتك إلى مجموعة RFQ-9 بنجاح',
            style: 'bg-emerald-100 border-emerald-500 text-emerald-950',
            target: req.type === 'paid' ? 'paid-flow' : 'waitlist-flow'
        },
        rejected: {
            label: 'تم رفض البزنس كارد — يرجى الاطلاع على السبب وإعادة الرفع',
            style: 'bg-red-50 border-red-300 text-rfq-red',
            target: req.type === 'paid' ? 'paid-flow' : 'waitlist-flow'
        }
    };

    const info = statusMap[req.status] || statusMap.pending_card;
    card.className = `mb-6 text-right rounded-2xl p-4 border-2 flex items-center justify-between gap-3 ${info.style}`;
    card.innerHTML = `
        <div>
            <div class="text-xs font-bold opacity-80">حالة طلبك الحالي (${req.type === 'paid' ? 'اشتراك 50 ر.س' : 'قائمة انتظار'})</div>
            <div class="font-black text-sm sm:text-base mt-0.5">${info.label}</div>
        </div>
        <button onclick="navigateTo('${info.target}')" class="shrink-0 bg-white px-3 py-1.5 rounded-xl font-bold text-xs shadow border border-current/20 hover:opacity-90">متابعة</button>
    `;
}

function renderJoinOptions() {
    // فقط العملة السعودية في مرحلة الدفع والاشتراك
}

function startFlow(type) {
    tempUploadedImage = null;
    tempReceiptImage = null;
    if (type === 'paid') navigateTo('paid-flow');
    else navigateTo('waitlist-flow');
}

function compressImageDataUrl(file, callback) {
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            const maxWidth = 850;
            const scale = Math.min(1, maxWidth / img.width);
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            callback(canvas.toDataURL('image/jpeg', 0.78));
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function handleCardFileChange(event, previewId) {
    const file = event.target.files[0];
    if (!file) return;

    compressImageDataUrl(file, function(dataUrl) {
        tempUploadedImage = dataUrl;
        const img = document.getElementById(previewId);
        img.src = tempUploadedImage;
        img.classList.remove('hidden');
        const placeholder = document.getElementById(previewId + '-placeholder');
        if (placeholder) placeholder.classList.add('hidden');
    });
}

function handleReceiptFileChange(event, previewId) {
    const file = event.target.files[0];
    if (!file) return;

    compressImageDataUrl(file, function(dataUrl) {
        tempReceiptImage = dataUrl;
        const img = document.getElementById(previewId);
        img.src = tempReceiptImage;
        img.classList.remove('hidden');
        const placeholder = document.getElementById(previewId + '-placeholder');
        if (placeholder) placeholder.classList.add('hidden');
    });
}

function submitBusinessCard(type) {
    if (!tempUploadedImage) {
        showToast('يرجى اختيار صورة البزنس كارد أولاً', 'error');
        return;
    }

    // إزالة أي طلب سابق مرفوض لنفس المستخدم
    state.requests = state.requests.filter(r => !(
        r.phone === state.currentUser.phone &&
        r.countryCode === state.currentUser.countryCode &&
        r.status === 'rejected'
    ));

    const existing = getUserRequest();
    if (existing) {
        showToast('لديك طلب قائم بالفعل قيد المتابعة', 'info');
        return;
    }

    const newReq = {
        id: 'REQ-' + Math.floor(100000 + Math.random() * 900000),
        countryCode: state.currentUser.countryCode,
        phone: state.currentUser.phone,
        type,
        status: 'pending_card',
        cardImage: tempUploadedImage,
        receiptImage: null,
        createdAt: getGregorianDate(),
        createdTime: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
        adminNote: '',
        paymentNote: '',
        paymentRef: null,
        paidAt: null,
        addedAt: null
    };

    state.requests.unshift(newReq);
    state.notifications.unshift({
        id: 'N-' + Date.now(),
        message: `طلب مراجعة بزنس كارد جديد (${type === 'paid' ? 'اشتراك 50 ر.س' : 'قائمة انتظار'}) من ${state.currentUser.countryCode} ${state.currentUser.phone}`,
        date: getGregorianDateTime(),
        read: false
    });

    tempUploadedImage = null;
    saveState();
    showToast('تم إرسال البزنس كارد بنجاح للمشرف', 'success');

    if (type === 'paid') renderPaidFlow();
    else renderWaitlistFlow();
    lucide.createIcons();
}

// ================= مسار الاشتراك المدفوع (STC Pay) =================
function renderPaidFlow() {
    const container = document.getElementById('paid-flow-content');
    const req = getUserRequest('paid');
    const s1 = document.getElementById('paid-step1-circle');
    const s2 = document.getElementById('paid-step2-circle');
    const bar = document.getElementById('paid-progress-bar');

    if (!req || req.status === 'rejected') {
        bar.style.width = '25%';
        s2.className = 'w-8 h-8 rounded-full bg-slate-200 text-slate-500 font-black flex items-center justify-center text-sm';
        container.innerHTML = `
            ${req && req.status === 'rejected' ? `<div class="mb-4 p-3 rounded-2xl bg-red-50 border border-red-200 text-rfq-red text-sm font-bold">سبب الرفض من المشرف: ${req.adminNote || 'الصورة غير واضحة'}</div>` : ''}
            <h3 class="text-lg font-black text-rfq-slate mb-1">الخطوة 1: إدراج صورة البزنس كارد</h3>
            <p class="text-sm text-slate-600 mb-5">سيتم التحقق من البزنس كارد من قبل المشرف قبل فتح خطوة الدفع (50 ريال سعودي عبر STC Pay).</p>

            <label class="block cursor-pointer border-2 border-dashed border-rfq-cyan bg-sky-50/50 hover:bg-sky-50 rounded-2xl p-6 text-center transition mb-5">
                <input type="file" accept="image/*" class="hidden" onchange="handleCardFileChange(event, 'paid-card-preview')">
                <div id="paid-card-preview-placeholder" class="space-y-2">
                    <div class="w-12 h-12 mx-auto rounded-full bg-white shadow flex items-center justify-center text-rfq-blue">
                        <i data-lucide="upload-cloud" class="w-6 h-6"></i>
                    </div>
                    <div class="font-bold text-rfq-slate text-sm">اضغط هنا لاختيار صورة البزنس كارد</div>
                    <div class="text-xs text-slate-500">صورة واضحة تحتوي الاسم، الشركة، النشاط، ووسيلة التواصل</div>
                </div>
                <img id="paid-card-preview" class="hidden max-h-52 mx-auto rounded-xl shadow border border-slate-200" alt="Preview">
            </label>

            <button onclick="submitBusinessCard('paid')" class="w-full bg-rfq-blue hover:bg-rfq-darkBlue text-white font-extrabold py-3.5 rounded-2xl shadow-lg transition flex items-center justify-center gap-2">
                <i data-lucide="send" class="w-5 h-5"></i>
                إرسال البزنس كارد للمراجعة
            </button>
        `;
    } else if (req.status === 'pending_card') {
        bar.style.width = '50%';
        container.innerHTML = `
            <div class="text-center py-4 space-y-4">
                <div class="w-16 h-16 mx-auto rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
                    <i data-lucide="hourglass" class="w-8 h-8"></i>
                </div>
                <h3 class="text-xl font-black text-rfq-slate">بانتظار مراجعة المشرف للبزنس كارد</h3>
                <p class="text-sm text-slate-600 max-w-md mx-auto">تم استلام صورتك بنجاح. فور موافقة المشرف سيتم فتح شاشة التحويل عبر STC Pay بمبلغ 50 ريال سعودي.</p>
                <img src="${req.cardImage}" class="max-h-44 mx-auto rounded-xl border border-slate-200 shadow-sm" alt="Uploaded Card">
            </div>
        `;
    } else if (req.status === 'awaiting_payment') {
        bar.style.width = '85%';
        s1.className = 'w-8 h-8 rounded-full bg-emerald-500 text-white font-black flex items-center justify-center text-sm';
        s2.className = 'w-8 h-8 rounded-full bg-rfq-blue text-white font-black flex items-center justify-center text-sm';
        container.innerHTML = `
            <div class="space-y-5">
                ${req.paymentNote ? `<div class="p-3 rounded-2xl bg-red-50 border border-red-200 text-rfq-red text-xs font-bold">ملاحظة المشرف على الإيصال السابق: ${req.paymentNote}</div>` : ''}
                <div class="bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-2xl p-3 flex items-center gap-2 text-sm font-bold">
                    <i data-lucide="badge-check" class="w-5 h-5 shrink-0"></i>
                    تمت الموافقة على البزنس كارد الخاص بك!
                </div>

                <div>
                    <h3 class="text-xl font-black text-rfq-slate">الخطوة 2: التحويل عبر STC Pay</h3>
                    <p class="text-sm text-slate-600 mt-1">يرجى تحويل رسوم الاشتراك (50 ريال سعودي) عبر تطبيق STC Pay إلى الرقم التالي ثم إرفاق صورة الإيصال:</p>
                </div>

                <!-- بطاقة معلومات التحويل -->
                <div class="bg-slate-50 border-2 border-rfq-blue/30 rounded-2xl p-4 space-y-3">
                    <div class="flex items-center justify-between bg-white rounded-xl p-3 border border-slate-200">
                        <div>
                            <div class="text-xs text-slate-500 font-bold">المبلغ المطلوب</div>
                            <div class="text-xl font-black text-rfq-blue">50 ريال سعودي</div>
                        </div>
                        <span class="bg-rfq-red/10 text-rfq-red font-black text-xs px-3 py-1.5 rounded-full border border-rfq-red/20">STC Pay</span>
                    </div>
                    <div class="flex items-center justify-between bg-white rounded-xl p-3 border border-slate-200">
                        <div>
                            <div class="text-xs text-slate-500 font-bold">رقم محفظة STC Pay</div>
                            <div class="text-lg font-black text-rfq-slate tracking-wider" dir="ltr">${STC_PAY_NUMBER}</div>
                        </div>
                        <button type="button" onclick="copyStcNumber()" class="bg-rfq-blue hover:bg-rfq-darkBlue text-white text-xs font-bold px-3 py-2 rounded-xl transition flex items-center gap-1.5">
                            <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                            نسخ الرقم
                        </button>
                    </div>
                </div>

                <!-- رفع إيصال التحويل -->
                <div>
                    <label class="block text-sm font-bold text-rfq-slate mb-2">إرفاق صورة إيصال التحويل من STC Pay</label>
                    <label class="block cursor-pointer border-2 border-dashed border-rfq-blue bg-sky-50/50 hover:bg-sky-50 rounded-2xl p-5 text-center transition">
                        <input type="file" accept="image/*" class="hidden" onchange="handleReceiptFileChange(event, 'receipt-preview')">
                        <div id="receipt-preview-placeholder" class="space-y-1.5">
                            <div class="w-11 h-11 mx-auto rounded-full bg-white shadow flex items-center justify-center text-rfq-blue">
                                <i data-lucide="receipt" class="w-5 h-5"></i>
                            </div>
                            <div class="font-bold text-rfq-slate text-sm">اضغط لاختيار صورة الإيصال</div>
                            <div class="text-xs text-slate-500">تأكد من وضوح المبلغ واسم المستلم ورقم العملية</div>
                        </div>
                        <img id="receipt-preview" class="hidden max-h-52 mx-auto rounded-xl shadow border border-slate-200" alt="Receipt Preview">
                    </label>
                </div>

                <button onclick="submitPaymentReceipt('${req.id}')" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-lg py-4 rounded-2xl shadow-xl transition flex items-center justify-center gap-2">
                    <i data-lucide="send-horizontal" class="w-5 h-5"></i>
                    إرسال الإيصال للتحقق من المشرف
                </button>
            </div>
        `;
    } else if (req.status === 'pending_payment_verify') {
        bar.style.width = '90%';
        s1.className = 'w-8 h-8 rounded-full bg-emerald-500 text-white font-black flex items-center justify-center text-sm';
        s2.className = 'w-8 h-8 rounded-full bg-amber-500 text-white font-black flex items-center justify-center text-sm';
        container.innerHTML = `
            <div class="text-center py-4 space-y-4">
                <div class="w-16 h-16 mx-auto rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
                    <i data-lucide="receipt-text" class="w-8 h-8"></i>
                </div>
                <h3 class="text-xl font-black text-rfq-slate">بانتظار تحقق المشرف من إيصال الدفع</h3>
                <p class="text-sm text-slate-600 max-w-md mx-auto">تم استلام إيصال التحويل الخاص بك بنجاح عبر STC Pay بمبلغ 50 ريال سعودي. يقوم المشرف الآن بمراجعة الإيصال وتأكيد الإضافة للمجموعة.</p>
                <img src="${req.receiptImage}" class="max-h-48 mx-auto rounded-xl border border-slate-200 shadow-sm" alt="Receipt">
                <div class="inline-block bg-slate-100 border border-slate-300 rounded-2xl px-5 py-2 text-sm font-bold" dir="ltr">${req.countryCode} ${req.phone}</div>
            </div>
        `;
    } else {
        bar.style.width = '100%';
        s1.className = 'w-8 h-8 rounded-full bg-emerald-500 text-white font-black flex items-center justify-center text-sm';
        s2.className = 'w-8 h-8 rounded-full bg-emerald-500 text-white font-black flex items-center justify-center text-sm';
        const isAdded = req.status === 'added';
        container.innerHTML = `
            <div class="text-center py-6 space-y-4">
                <div class="w-20 h-20 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <i data-lucide="${isAdded ? 'party-popper' : 'check-circle-2'}" class="w-10 h-10"></i>
                </div>
                <h3 class="text-2xl font-black text-emerald-700">${isAdded ? 'تمت إضافتك للمجموعة بنجاح!' : 'تم تأكيد إيصال الدفع بنجاح'}</h3>
                <p class="text-sm text-slate-600 max-w-md mx-auto">
                    ${isAdded ? 'أهلاً بك في مجموعة RFQ-9 | MEDICAL RFQ على الواتساب.' : 'تم التحقق من إيصال التحويل (50 ريال سعودي)، وسيتم إضافتك إلى المجموعة في أقرب وقت.'}
                </p>
                <div class="inline-block bg-slate-100 border border-slate-300 rounded-2xl px-5 py-2.5 text-sm font-bold" dir="ltr">${req.countryCode} ${req.phone}</div>
            </div>
        `;
    }
}

function copyStcNumber() {
    navigator.clipboard?.writeText(STC_PAY_NUMBER_RAW);
    showToast('تم نسخ رقم STC Pay: ' + STC_PAY_NUMBER, 'success');
}

function submitPaymentReceipt(reqId) {
    const req = state.requests.find(r => r.id === reqId);
    if (!req) return;

    if (!tempReceiptImage) {
        showToast('يرجى إرفاق صورة إيصال التحويل من STC Pay أولاً', 'error');
        return;
    }

    req.receiptImage = tempReceiptImage;
    req.status = 'pending_payment_verify';
    req.paidAt = getGregorianDateTime();
    req.paymentRef = 'STC Pay - ' + STC_PAY_NUMBER;
    req.paymentNote = '';

    state.payments.unshift({
        id: 'PAY-' + Date.now(),
        requestId: req.id,
        countryCode: req.countryCode,
        phone: req.phone,
        amount: 50,
        currency: 'SAR',
        method: 'STC Pay',
        transactionRef: STC_PAY_NUMBER,
        receiptImage: tempReceiptImage,
        status: 'pending_verify',
        paidAt: req.paidAt
    });

    state.notifications.unshift({
        id: 'N-' + Date.now(),
        message: `إيصال STC Pay جديد (50 ر.س) من ${req.countryCode} ${req.phone} — بانتظار التحقق`,
        date: getGregorianDateTime(),
        read: false
    });

    tempReceiptImage = null;
    saveState();
    showToast('تم إرسال إيصال الدفع بنجاح وهو الآن بانتظار تحقق المشرف', 'success');
    renderPaidFlow();
    lucide.createIcons();
}

// ================= مسار قائمة الانتظار =================
function renderWaitlistFlow() {
    const container = document.getElementById('waitlist-flow-content');
    const req = getUserRequest('waitlist');
    const s1 = document.getElementById('wait-step1-circle');
    const s2 = document.getElementById('wait-step2-circle');
    const bar = document.getElementById('wait-progress-bar');

    if (!req || req.status === 'rejected') {
        bar.style.width = '25%';
        container.innerHTML = `
            ${req && req.status === 'rejected' ? `<div class="mb-4 p-3 rounded-2xl bg-red-50 border border-red-200 text-rfq-red text-sm font-bold">سبب الرفض من المشرف: ${req.adminNote || 'الصورة غير واضحة'}</div>` : ''}
            <h3 class="text-lg font-black text-rfq-slate mb-1">الخطوة 1: إدراج صورة البزنس كارد</h3>
            <p class="text-sm text-slate-600 mb-5">قم برفع صورة بطاقة العمل ليتم التحقق منها ثم إدراجك في قائمة الانتظار حسب الدور.</p>

            <label class="block cursor-pointer border-2 border-dashed border-rfq-blue bg-slate-50 hover:bg-sky-50 rounded-2xl p-6 text-center transition mb-5">
                <input type="file" accept="image/*" class="hidden" onchange="handleCardFileChange(event, 'wait-card-preview')">
                <div id="wait-card-preview-placeholder" class="space-y-2">
                    <div class="w-12 h-12 mx-auto rounded-full bg-white shadow flex items-center justify-center text-rfq-blue">
                        <i data-lucide="image-plus" class="w-6 h-6"></i>
                    </div>
                    <div class="font-bold text-rfq-slate text-sm">اضغط لاختيار صورة البزنس كارد</div>
                    <div class="text-xs text-slate-500">صورة واضحة تحتوي الاسم، الشركة، النشاط، ووسيلة التواصل</div>
                </div>
                <img id="wait-card-preview" class="hidden max-h-52 mx-auto rounded-xl shadow border border-slate-200" alt="Preview">
            </label>

            <button onclick="submitBusinessCard('waitlist')" class="w-full bg-rfq-blue hover:bg-rfq-darkBlue text-white font-extrabold py-3.5 rounded-2xl shadow-lg transition flex items-center justify-center gap-2">
                <i data-lucide="send" class="w-5 h-5"></i>
                إرسال للتحقق والتسجيل في الانتظار
            </button>
        `;
    } else if (req.status === 'pending_card') {
        bar.style.width = '50%';
        container.innerHTML = `
            <div class="text-center py-4 space-y-4">
                <div class="w-16 h-16 mx-auto rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
                    <i data-lucide="hourglass" class="w-8 h-8"></i>
                </div>
                <h3 class="text-xl font-black text-rfq-slate">بانتظار مراجعة المشرف للبزنس كارد</h3>
                <p class="text-sm text-slate-600">فور موافقة المشرف سيتم وضعك في قائمة الانتظار الرسمية حسب الدور.</p>
                <img src="${req.cardImage}" class="max-h-44 mx-auto rounded-xl border border-slate-200 shadow-sm" alt="Uploaded Card">
            </div>
        `;
    } else {
        bar.style.width = '100%';
        s1.className = 'w-8 h-8 rounded-full bg-emerald-500 text-white font-black flex items-center justify-center text-sm';
        s2.className = 'w-8 h-8 rounded-full bg-emerald-500 text-white font-black flex items-center justify-center text-sm';
        container.innerHTML = `
            <div class="text-center py-6 space-y-4">
                <div class="w-20 h-20 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <i data-lucide="clock-4" class="w-10 h-10"></i>
                </div>
                <h3 class="text-2xl font-black text-rfq-slate">تم وضعك في قائمة الانتظار بنجاح</h3>
                <p class="text-sm text-slate-600">تم اعتماد البزنس كارد وإدراجك في قائمة الانتظار حسب الدور، وسيتم التواصل معك عند توفر مقعد.</p>
                <div class="max-w-sm mx-auto bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 space-y-2 text-sm">
                    <div class="flex justify-between"><span class="text-slate-500 font-bold">رقم الهاتف:</span><strong dir="ltr">${req.countryCode} ${req.phone}</strong></div>
                    <div class="flex justify-between"><span class="text-slate-500 font-bold">الحالة:</span><strong class="text-emerald-600">في قائمة الانتظار</strong></div>
                </div>
            </div>
        `;
    }
}

// ================= لوحة تحكم المشرف =================
function switchAdminTab(tab) {
    state.adminTab = tab;
    saveState();
    renderAdminPanel();
}

function renderAdminPanel() {
    const pending = state.requests.filter(r => r.status === 'pending_card');
    const paid = state.requests.filter(r => r.type === 'paid' && ['awaiting_payment', 'pending_payment_verify', 'paid', 'added'].includes(r.status));
    const pendingPaidVerifyCount = paid.filter(r => r.status === 'pending_payment_verify').length;
    const waitlist = state.requests.filter(r => r.type === 'waitlist' && ['in_waitlist', 'added'].includes(r.status));

    document.getElementById('count-pending').textContent = pending.length;
    document.getElementById('count-paid').textContent = pendingPaidVerifyCount;
    document.getElementById('count-waitlist').textContent = waitlist.filter(r => r.status === 'in_waitlist').length;
    document.getElementById('count-users').textContent = state.users.length;

    const tabs = ['pending', 'paid', 'waitlist', 'users'];
    tabs.forEach(t => {
        const btn = document.getElementById(`tab-${t}`);
        if (!btn) return;
        if (t === state.adminTab) {
            btn.className = 'admin-tab flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition bg-rfq-blue text-white shadow';
        } else {
            btn.className = 'admin-tab flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition bg-slate-100 text-slate-700 hover:bg-slate-200';
        }
    });

    const notifArea = document.getElementById('admin-notifications-area');
    const unread = state.notifications.filter(n => !n.read);
    if (unread.length > 0) {
        notifArea.classList.remove('hidden');
        notifArea.innerHTML = `
            <div class="flex items-start justify-between gap-3">
                <div class="space-y-1">
                    <div class="font-black text-amber-900 text-sm flex items-center gap-1.5">
                        <i data-lucide="bell-ring" class="w-4 h-4 text-rfq-red"></i>
                        إشعارات جديدة (${unread.length})
                    </div>
                    ${unread.slice(0, 4).map(n => `<div class="text-xs font-bold text-amber-800">• ${n.message} <span class="text-amber-600 font-normal">(${n.date})</span></div>`).join('')}
                </div>
                <button onclick="markNotificationsRead()" class="shrink-0 bg-white text-xs font-bold px-3 py-1.5 rounded-lg border border-amber-300 text-amber-900 hover:bg-amber-100">تحديد كمقروء</button>
            </div>
        `;
    } else {
        notifArea.classList.add('hidden');
    }

    const container = document.getElementById('admin-tab-content');

    // 1) تبويب مراجعة البطاقات
    if (state.adminTab === 'pending') {
        if (pending.length === 0) {
            container.innerHTML = `<div class="text-center py-12 text-slate-400 font-bold">لا توجد بطاقات بانتظار المراجعة حالياً.</div>`;
        } else {
            container.innerHTML = `<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                ${pending.map(r => {
                    const wa = `https://wa.me/${r.countryCode.replace('+', '')}${r.phone}`;
                    const c = getCountryByCode(r.countryCode);
                    return `
                        <div class="request-card border-2 border-slate-200 rounded-2xl p-4 flex flex-col justify-between gap-3 bg-slate-50/70">
                            <div class="flex items-start justify-between gap-2">
                                <div>
                                    <div class="font-black text-rfq-slate text-base" dir="ltr">${c.flag} ${r.countryCode} ${r.phone}</div>
                                    <div class="text-xs text-slate-500 mt-0.5">التاريخ الميلادي: ${r.createdAt} • ${r.createdTime}</div>
                                </div>
                                <span class="text-xs font-black px-2.5 py-1 rounded-full ${r.type === 'paid' ? 'bg-sky-100 text-rfq-blue' : 'bg-emerald-100 text-emerald-700'}">
                                    ${r.type === 'paid' ? 'اشتراك 50 ر.س' : 'قائمة انتظار'}
                                </span>
                            </div>
                            <img src="${r.cardImage}" onclick="openImageModal('${r.cardImage}', 'بزنس كارد: ${r.countryCode} ${r.phone}')"
                                 class="w-full h-40 object-cover rounded-xl border border-slate-300 cursor-pointer hover:opacity-90 transition" title="اضغط للتكبير">
                            <a href="${wa}" target="_blank" class="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 py-2 rounded-xl transition">
                                <i data-lucide="message-circle" class="w-4 h-4"></i>
                                فتح محادثة واتساب مع العضو
                            </a>
                            <div class="grid grid-cols-2 gap-2">
                                <button onclick="approveRequest('${r.id}')" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-xl text-sm transition">موافقة</button>
                                <button onclick="rejectRequest('${r.id}')" class="bg-rfq-red hover:bg-red-700 text-white font-bold py-2 rounded-xl text-sm transition">رفض</button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>`;
        }
    }

    // 2) تبويب المشتركين وإيصالات STC Pay
    else if (state.adminTab === 'paid') {
        if (paid.length === 0) {
            container.innerHTML = `<div class="text-center py-12 text-slate-400 font-bold">لا توجد طلبات اشتراك حتى الآن.</div>`;
        } else {
            container.innerHTML = `
                <div class="space-y-4">
                    ${paid.map(r => {
                        const wa = `https://wa.me/${r.countryCode.replace('+', '')}${r.phone}`;
                        const c = getCountryByCode(r.countryCode);
                        return `
                            <div class="request-card border-2 border-slate-200 rounded-2xl p-4 bg-slate-50/70 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                                <div class="space-y-1.5 flex-1">
                                    <div class="flex items-center gap-2 flex-wrap">
                                        <span class="font-black text-rfq-slate text-base" dir="ltr">${c.flag} ${r.countryCode} ${r.phone}</span>
                                        ${r.status === 'awaiting_payment'
                                            ? '<span class="bg-sky-100 text-rfq-blue text-xs font-bold px-2.5 py-1 rounded-full">موافق — بانتظار دفع العضو</span>'
                                            : r.status === 'pending_payment_verify'
                                                ? '<span class="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-1 rounded-full">إيصال STC Pay بانتظار التحقق</span>'
                                                : r.status === 'paid'
                                                    ? '<span class="bg-emerald-100 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-full">تم تأكيد الدفع — جاهز للإضافة</span>'
                                                    : '<span class="bg-emerald-100 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-full">تمت الإضافة للمجموعة</span>'}
                                    </div>
                                    <div class="text-xs text-slate-500 font-bold">
                                        المبلغ: <span class="text-rfq-blue font-black">50 ر.س (STC Pay)</span>
                                        ${r.paidAt ? ` • تاريخ الإرسال الميلادي: ${r.paidAt}` : ''}
                                    </div>
                                    ${r.paymentNote ? `<div class="text-xs font-bold text-rfq-red">ملاحظة: ${r.paymentNote}</div>` : ''}
                                </div>

                                <div class="flex items-center gap-2 flex-wrap">
                                    ${r.receiptImage ? `
                                        <button onclick="openImageModal('${r.receiptImage}', 'إيصال STC Pay: ${r.countryCode} ${r.phone}')"
                                                class="flex flex-col items-center gap-1 bg-white p-1.5 rounded-xl border-2 border-slate-200 hover:border-rfq-blue transition">
                                            <img src="${r.receiptImage}" class="w-16 h-12 object-cover rounded-lg" alt="Receipt">
                                            <span class="text-[10px] font-bold text-rfq-blue">عرض الإيصال</span>
                                        </button>
                                    ` : ''}

                                    <a href="${wa}" target="_blank" class="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-2 rounded-xl border border-emerald-200 hover:bg-emerald-100">واتساب</a>

                                    ${r.status === 'pending_payment_verify' ? `
                                        <button onclick="verifyPaymentReceipt('${r.id}')" class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition">✓ تأكيد الإيصال</button>
                                        <button onclick="rejectPaymentReceipt('${r.id}')" class="bg-rfq-red hover:bg-red-700 text-white text-xs font-bold px-3 py-2 rounded-xl transition">✕ رفض الإيصال</button>
                                    ` : r.status === 'paid' ? `
                                        <button onclick="markAddedToGroup('${r.id}')" class="bg-rfq-blue hover:bg-rfq-darkBlue text-white text-xs font-bold px-3.5 py-2 rounded-xl transition">✓ تمت الإضافة للمجموعة</button>
                                    ` : r.status === 'added' ? `
                                        <span class="text-xs text-emerald-700 font-black px-2">مكتمل ✓</span>
                                    ` : ''}
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            `;
        }
    }

    // 3) تبويب قائمة الانتظار (مع إظهار التاريخ الميلادي للمشرف)
    else if (state.adminTab === 'waitlist') {
        if (waitlist.length === 0) {
            container.innerHTML = `<div class="text-center py-12 text-slate-400 font-bold">قائمة الانتظار فارغة حالياً.</div>`;
        } else {
            const sorted = [...waitlist].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
            container.innerHTML = `
                <div class="overflow-x-auto">
                    <table class="w-full text-right border-collapse">
                        <thead>
                            <tr class="bg-slate-100 text-slate-600 text-xs">
                                <th class="p-3 rounded-r-xl">الترتيب</th>
                                <th class="p-3">رقم الهاتف</th>
                                <th class="p-3">تاريخ التسجيل الميلادي</th>
                                <th class="p-3">البزنس كارد</th>
                                <th class="p-3 rounded-l-xl">الإجراء</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100 text-sm">
                            ${sorted.map((r, i) => {
                                const wa = `https://wa.me/${r.countryCode.replace('+', '')}${r.phone}`;
                                const c = getCountryByCode(r.countryCode);
                                return `
                                    <tr>
                                        <td class="p-3 font-black text-rfq-blue">#${i + 1}</td>
                                        <td class="p-3 font-black" dir="ltr">${c.flag} ${r.countryCode} ${r.phone}</td>
                                        <td class="p-3 font-bold text-rfq-slate">${r.createdAt}</td>
                                        <td class="p-3">
                                            <button onclick="openImageModal('${r.cardImage}', 'بزنس كارد: ${r.countryCode} ${r.phone}')" class="text-xs font-bold text-rfq-cyan underline">عرض الصورة</button>
                                        </td>
                                        <td class="p-3">
                                            <div class="flex items-center gap-1.5 flex-wrap">
                                                <a href="${wa}" target="_blank" class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-200 hover:bg-emerald-100">واتساب</a>
                                                ${r.status === 'added'
                                                    ? '<span class="text-xs text-emerald-600 font-bold">تمت الإضافة ✓</span>'
                                                    : `<button onclick="markAddedToGroup('${r.id}')" class="bg-rfq-slate hover:bg-rfq-blue text-white text-xs font-bold px-3 py-1.5 rounded-lg transition">ترقية / تمت الإضافة</button>`}
                                            </div>
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        }
    }

    // 4) تبويب سجل الدخول والأعضاء
    else if (state.adminTab === 'users') {
        if (state.loginLogs.length === 0) {
            container.innerHTML = `<div class="text-center py-12 text-slate-400 font-bold">لا يوجد سجل دخول بعد.</div>`;
        } else {
            container.innerHTML = `
                <div class="overflow-x-auto">
                    <table class="w-full text-right border-collapse">
                        <thead>
                            <tr class="bg-slate-100 text-slate-600 text-xs">
                                <th class="p-3 rounded-r-xl">الصفة</th>
                                <th class="p-3">رقم الهاتف / اسم المستخدم</th>
                                <th class="p-3">تاريخ ووقت الدخول (ميلادي)</th>
                                <th class="p-3 rounded-l-xl">حالة طلب الانضمام</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100 text-sm">
                            ${state.loginLogs.map(log => {
                                let reqStatus = 'لا يوجد طلب';
                                if (log.role === 'member') {
                                    const req = state.requests.find(r => r.phone === log.phone && r.countryCode === log.countryCode);
                                    if (req) {
                                        const map = {
                                            pending_card: 'بانتظار مراجعة البطاقة',
                                            awaiting_payment: 'بانتظار الدفع عبر STC Pay (50 ر.س)',
                                            pending_payment_verify: 'بانتظار تحقق المشرف من إيصال STC Pay',
                                            paid: 'تم تأكيد الدفع — بانتظار الإضافة',
                                            in_waitlist: 'في قائمة الانتظار',
                                            added: 'تمت الإضافة للمجموعة',
                                            rejected: 'مرفوض'
                                        };
                                        reqStatus = map[req.status] || req.status;
                                    }
                                } else {
                                    reqStatus = '—';
                                }
                                return `
                                    <tr>
                                        <td class="p-3">
                                            <span class="text-xs font-black px-2.5 py-1 rounded-full ${log.role === 'admin' ? 'bg-rfq-slate text-rfq-sky' : 'bg-sky-100 text-rfq-blue'}">
                                                ${log.role === 'admin' ? 'مشرف' : 'عضو'}
                                            </span>
                                        </td>
                                        <td class="p-3 font-black" dir="ltr">${log.identity}</td>
                                        <td class="p-3 text-slate-600 text-xs">${log.date}</td>
                                        <td class="p-3 text-xs font-bold text-slate-700">${reqStatus}</td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        }
    }

    lucide.createIcons();
}

function approveRequest(reqId) {
    const req = state.requests.find(r => r.id === reqId);
    if (!req) return;

    if (req.type === 'paid') {
        req.status = 'awaiting_payment';
        showToast('تمت الموافقة! تم فتح خطوة الدفع عبر STC Pay (50 ريال سعودي) للعضو.', 'success');
    } else {
        req.status = 'in_waitlist';
        showToast('تمت الموافقة ووضع العضو في قائمة الانتظار.', 'success');
    }
    saveState();
    renderAdminPanel();
}

function rejectRequest(reqId) {
    const req = state.requests.find(r => r.id === reqId);
    if (!req) return;

    const reason = prompt('اكتب سبب رفض البزنس كارد (سيظهر للعضو):', 'الصورة غير واضحة، يرجى إعادة رفع البزنس كارد.');
    if (reason === null) return;

    req.status = 'rejected';
    req.adminNote = reason.trim() || 'الصورة غير واضحة';
    saveState();
    showToast('تم رفض الطلب وإرسال السبب للعضو.', 'info');
    renderAdminPanel();
}

function verifyPaymentReceipt(reqId) {
    const req = state.requests.find(r => r.id === reqId);
    if (!req) return;

    req.status = 'paid';
    req.paymentNote = '';

    const payment = state.payments.find(p => p.requestId === req.id);
    if (payment) payment.status = 'verified';

    saveState();
    showToast('تم تأكيد إيصال STC Pay بنجاح، يمكنك الآن تسجيل الإضافة للمجموعة.', 'success');
    renderAdminPanel();
}

function rejectPaymentReceipt(reqId) {
    const req = state.requests.find(r => r.id === reqId);
    if (!req) return;

    const reason = prompt('اكتب سبب رفض إيصال STC Pay (سيظهر للعضو لإعادة الإرسال):', 'الإيصال غير واضح أو المبلغ غير مطابق (50 ريال سعودي).');
    if (reason === null) return;

    req.status = 'awaiting_payment';
    req.paymentNote = reason.trim() || 'الإيصال غير واضح';

    const payment = state.payments.find(p => p.requestId === req.id);
    if (payment) payment.status = 'rejected';

    saveState();
    showToast('تم رفض الإيصال وإعادة فتح خطوة الدفع للعضو.', 'info');
    renderAdminPanel();
}

function markAddedToGroup(reqId) {
    const req = state.requests.find(r => r.id === reqId);
    if (!req) return;
    req.status = 'added';
    req.addedAt = getGregorianDateTime();
    saveState();
    showToast('تم تحديث الحالة إلى: تمت الإضافة للمجموعة.', 'success');
    renderAdminPanel();
}

function markNotificationsRead() {
    state.notifications.forEach(n => n.read = true);
    saveState();
    renderAdminPanel();
}

function openChangePasswordModal() {
    const newPass = prompt('أدخل كلمة المرور الجديدة للمشرف:', '');
    if (!newPass) return;
    if (newPass.length < 6) {
        showToast('كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'error');
        return;
    }
    state.admin.password = newPass;
    saveState();
    showToast('تم تغيير كلمة مرور المشرف بنجاح', 'success');
}

// ================= نافذة تكبير الصورة =================
function openImageModal(src, title = 'معاينة الصورة') {
    document.getElementById('modal-img').src = src;
    document.getElementById('modal-title').textContent = title;
    document.getElementById('image-modal').classList.remove('hidden');
}

function closeImageModal() {
    document.getElementById('image-modal').classList.add('hidden');
}

// ================= التهيئة عند تحميل الصفحة =================
window.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    populateTermsContent();
    selectCountry('+966', 'السعودية');

    if (!state.currentUser) {
        navigateTo('login');
    } else if (state.currentUser.role === 'admin') {
        navigateTo('admin');
    } else {
        navigateTo('home');
    }
    lucide.createIcons();
});