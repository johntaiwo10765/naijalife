document.addEventListener('DOMContentLoaded', () => {

    // --- DATA ---
    const healthTips = [
        { id: 1, category: "Malaria", title: "Use Mosquito Nets", description: "Always sleep under an insecticide-treated mosquito net.", icon: "🦟" },
        { id: 2, category: "Malaria", title: "Eliminate Stagnant Water", description: "Mosquitoes breed in still water. Clear puddles and containers.", icon: "💧" },
        { id: 3, category: "Malaria", title: "Wear Protective Clothing", description: "Cover your skin with long sleeves and pants, especially at dusk.", icon: "👕" },
        { id: 4, category: "Malaria", title: "Use Insect Repellent", description: "Apply repellent containing DEET to exposed skin.", icon: "🧴" },
        { id: 5, category: "Cholera", title: "Drink Safe Water", description: "Drink only boiled, treated, or bottled water.", icon: "🚱" },
        { id: 6, category: "Cholera", title: "Wash Hands Frequently", description: "Wash hands with soap and safe water before eating and after using the toilet.", icon: "🧼" },
        { id: 7, category: "Cholera", title: "Cook Food Thoroughly", description: "Ensure all food, especially seafood, is cooked well and eaten hot.", icon: "🔥" },
        { id: 8, category: "Menstrual Hygiene", title: "Change Pads Regularly", description: "Change sanitary pads every 4-6 hours to prevent infections.", icon: "🩸" },
        { id: 9, category: "Menstrual Hygiene", title: "Dispose of Pads Properly", description: "Wrap used pads in paper and dispose of them in a bin.", icon: "🗑️" },
        { id: 10, category: "Child Health", title: "Exclusive Breastfeeding", description: "Breastfeed babies exclusively for the first 6 months.", icon: "🤱" },
        { id: 11, category: "Child Health", title: "Complete Immunizations", description: "Ensure your child receives all scheduled vaccinations on time.", icon: "💉" },
        { id: 12, category: "COVID-19", title: "Wear a Mask", description: "Wear a mask in crowded or enclosed public spaces.", icon: "😷" },
        { id: 13, category: "COVID-19", title: "Practice Social Distancing", description: "Keep a safe distance from others to reduce transmission.", icon: "📏" },
        { id: 14, category: "Women", title: "Regular Breast Self-Exams", description: "Perform monthly self-exams to check for any lumps or changes.", icon: "🙋‍♀️" },
        { id: 15, category: "Women", title: "Prenatal Care", description: "Attend regular check-ups during pregnancy for a healthy baby.", icon: "🤰" },
        { id: 16, category: "Men", title: "Prostate Health Checks", description: "Men over 50 should discuss prostate screening with their doctor.", icon: "👨‍⚕️" },
        { id: 17, category: "Men", title: "Manage Stress", description: "Find healthy ways to cope with stress, like exercise or hobbies.", icon: "🧘‍♂️" },
        { id: 18, category: "Kids", title: "Healthy Eating Habits", description: "Encourage a balanced diet with fruits, vegetables, and whole grains.", icon: "🍎" },
        { id: 19, category: "Kids", title: "Limit Screen Time", description: "Promote active play and limit time spent on electronic devices.", icon: "🏃‍♂️" },
        { id: 20, category: "Malaria", title: "Recognize Symptoms Early", description: "Fever, headache, and chills are common signs. Seek medical help quickly.", icon: "🤒" },
    ];
    
    const icons = {
        HomeIcon: `<svg class="h-6 w-6 mb-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>`,
        ShieldCheckIcon: `<svg class="h-6 w-6 mb-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>`,
        WomanIcon: `<svg class="h-6 w-6 mb-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>`,
        UserGroupIcon: `<svg class="h-6 w-6 mb-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.122-1.28-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.122-1.28.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>`,
        MapIcon: `<svg class="h-6 w-6 mb-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m-6 0l6-3m0 0l-6-4-6 4m12 0v10" /></svg>`,
    };

    const navItems = [
        { label: "Malaria", icon: icons.HomeIcon },
        { label: "Cholera", icon: icons.ShieldCheckIcon },
        { label: "Menstrual Hygiene", icon: icons.WomanIcon },
        { label: "Child Health", icon: icons.UserGroupIcon },
        { label: 'Map', icon: icons.MapIcon },
    ];
    
    // --- STATE ---
    let activeTab = navItems[0].label;
    let searchTerm = '';

    // --- DOM ELEMENTS ---
    const landingScreen = document.getElementById('landing-screen');
    const mainApp = document.getElementById('main-app');
    const startBtn = document.getElementById('start-browsing-btn');
    const offlineBanner = document.getElementById('offline-banner');
    const mainContent = document.getElementById('main-content');
    const bottomNav = document.getElementById('bottom-nav');

    // --- RENDER FUNCTIONS ---
    const renderTipsScreen = () => {
        const filteredTips = healthTips
            .filter(tip => tip.category === activeTab)
            .filter(tip => 
                tip.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                tip.description.toLowerCase().includes(searchTerm.toLowerCase())
            );

        const tipCardsHtml = filteredTips.length > 0 ? filteredTips.map(tip => `
            <div class="bg-white rounded-lg shadow-md p-4 flex flex-col justify-between">
                <div class="flex items-start">
                    <span class="text-2xl mr-4">${tip.icon}</span>
                    <div>
                        <h3 class="font-bold text-gray-800">${tip.title}</h3>
                        <p class="text-sm text-gray-600 mt-1">${tip.description}</p>
                    </div>
                </div>
                <div class="flex justify-end mt-4">
                    <button data-title="${tip.title}" data-description="${tip.description}" class="share-btn flex items-center px-3 py-1 bg-naija-blue text-white text-xs font-bold rounded-full hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-opacity-50">
                        <svg class="h-4 w-4 mr-1" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zM12.04 20.13c-1.55 0-3.05-.44-4.33-1.25l-.31-.18-3.22.84.86-3.14-.2-.32a8.19 8.19 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24s8.24 3.7 8.24 8.24-3.7 8.24-8.24 8.24zm4.52-6.2c-.25-.12-1.47-.72-1.7-.8-.23-.08-.39-.12-.56.12-.17.25-.64.8-.79.96-.15.17-.3.19-.56.06-.26-.12-1.09-.4-2.08-1.28-.77-.69-1.29-1.54-1.44-1.8-.15-.27-.02-.42.11-.54.11-.11.25-.27.37-.4.13-.12.17-.21.25-.33.08-.13.04-.25-.02-.37-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.55-.42h-.48c-.15 0-.39.04-.6.19-.2.15-.79.76-.79 1.85s.81 2.15.92 2.31c.12.17 1.58 2.41 3.83 3.39.54.23.96.36 1.29.47.69.21 1.32.18 1.82.11.56-.06 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.12-.22-.19-.47-.31z" /></svg>
                        Share
                    </button>
                </div>
            </div>
        `).join('') : `<p class="text-center text-gray-500 mt-8">No tips found for "${searchTerm}" in ${activeTab}.</p>`;

        mainContent.innerHTML = `
            <div class="p-4">
                <header class="flex items-center justify-between mb-4">
                    <div>
                        <h1 class="text-2xl font-bold text-gray-800">NaijaCare Lite</h1>
                        <p class="text-sm text-gray-500">Your pocket health guide</p>
                    </div>
                    <svg class="h-10 w-10" viewBox="0 0 100 100"><defs><linearGradient id="leafGradientHeader" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#22c55e;stop-opacity:1"></stop><stop offset="100%" style="stop-color:#16a34a;stop-opacity:1"></stop></linearGradient></defs><path d="M42,20 H58 V42 H80 V58 H58 V80 H42 V58 H20 V42 H42Z" class="fill-gray-300"></path><path d="M60,20 C80,20 90,40 70,60 C50,80 50,60 60,40 C65,30 60,20 60,20Z" fill="url(#leafGradientHeader)" transform="rotate(45 50 50)"></path></svg>
                </header>
                <div class="relative">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg class="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd" /></svg>
                    </div>
                    <input id="search-bar" type="text" placeholder="Search health tips..." value="${searchTerm}" class="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-naija-green focus:border-naija-green sm:text-sm shadow-sm" />
                </div>
                <h2 class="text-xl font-bold text-gray-700 mt-6 mb-4">${activeTab} Tips</h2>
                <div class="space-y-4">${tipCardsHtml}</div>
            </div>
        `;
        document.getElementById('search-bar').addEventListener('input', handleSearch);
    };

    const renderMapScreen = () => {
        const healthFacilities = [
            { name: "General Hospital, Gbagada", address: "Gbagada Expy, Lagos", phone: "08012345678" },
            { name: "Lagos University Teaching Hospital (LUTH)", address: "Idi-Araba, Lagos", phone: "08087654321" },
            { name: "St. Nicholas Hospital", address: "57 Campbell St, Lagos Island", phone: "08011223344" },
            { name: "Asokoro General Hospital", address: "Asokoro, Abuja", phone: "09012345678" },
        ];

        const facilitiesHtml = healthFacilities.map(facility => `
            <li class="bg-white p-3 rounded-lg shadow-sm border border-gray-200">
              <div class="flex items-center justify-between">
                <div class="flex items-start">
                    <svg class="h-5 w-5 text-naija-red mr-3 mt-1 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 20l-4.95-6.05a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" /></svg>
                    <div>
                        <p class="font-bold text-gray-900">${facility.name}</p>
                        <p class="text-xs text-gray-500">${facility.address}</p>
                    </div>
                </div>
                <a href="tel:${facility.phone}" aria-label="Call ${facility.name}" class="ml-2 flex-shrink-0 p-2 bg-naija-green text-white rounded-full hover:bg-green-700">
                    <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
                </a>
              </div>
            </li>
        `).join('');

        mainContent.innerHTML = `
            <div class="flex flex-col h-full">
                <header class="p-4"><h1 class="text-xl font-bold text-gray-800 text-center">Find Nearby Health Centers</h1></header>
                <div class="relative h-64 bg-gray-200">
                    <img src="https://picsum.photos/800/400?grayscale" alt="Map placeholder showing a grayscale aerial city view" class="w-full h-full object-cover opacity-50"/>
                    <div class="absolute inset-0 flex items-center justify-center"><p class="text-gray-600 font-semibold bg-white/70 px-4 py-2 rounded-lg">Map view would be here</p></div>
                </div>
                <div class="p-4 flex-grow">
                    <h2 class="text-lg font-semibold text-gray-700 mb-3">Facilities Near You:</h2>
                    <ul class="space-y-3">${facilitiesHtml}</ul>
                </div>
            </div>
        `;
    };

    const renderBottomNav = () => {
        bottomNav.innerHTML = navItems.map(item => {
            const isActive = activeTab === item.label;
            const activeClass = 'text-naija-green';
            const inactiveClass = 'text-gray-500 hover:text-naija-green';
            return `
                <button data-label="${item.label}" class="nav-btn flex flex-col items-center justify-center w-full h-full text-xs font-medium focus:outline-none transition-colors duration-200 ${isActive ? activeClass : inactiveClass}" aria-label="Go to ${item.label} section" ${isActive ? 'aria-current="page"' : ''} style="min-width: 44px; min-height: 44px;">
                    ${item.icon}
                    <span>${item.label === 'Map' ? 'Locator' : item.label}</span>
                </button>
            `;
        }).join('');
        document.querySelectorAll('.nav-btn').forEach(btn => btn.addEventListener('click', handleNavClick));
    };

    const renderContent = () => {
        if (activeTab === 'Map') {
            renderMapScreen();
        } else {
            renderTipsScreen();
        }
    };
    
    const updateOnlineStatus = () => {
        if (navigator.onLine) {
            offlineBanner.classList.add('hidden');
        } else {
            offlineBanner.classList.remove('hidden');
        }
    };

    // --- EVENT HANDLERS ---
    const handleNavClick = (event) => {
        const label = event.currentTarget.dataset.label;
        if (activeTab !== label) {
            activeTab = label;
            searchTerm = ''; // Reset search on tab change
            renderContent();
            renderBottomNav();
        }
    };
    
    const handleSearch = (event) => {
        searchTerm = event.target.value;
        renderTipsScreen();
    };

    const handleShare = (event) => {
        const button = event.target.closest('.share-btn');
        if (button) {
            const title = button.dataset.title;
            const description = button.dataset.description;
            const message = encodeURIComponent(`*NaijaCare Tip: ${title}*\n\n${description}`);
            window.open(`https://wa.me/?text=${message}`, '_blank');
        }
    };

    // --- INITIALIZATION ---
    startBtn.addEventListener('click', () => {
        landingScreen.classList.remove('active');
        mainApp.classList.add('active');
        renderContent();
        renderBottomNav();
    });

    mainContent.addEventListener('click', handleShare);
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    // Initial check
    updateOnlineStatus();
});
