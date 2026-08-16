// Pawtopia - Main JavaScript Functionality
// Comprehensive pet care platform interactions

class Pawtopia {
    constructor() {
        this.pets = this.initializePets();
        this.currentFilters = {
            species: 'all',
            age: 'all',
            size: 'all',
            temperament: 'all'
        };
        this.appointments = [];
        this.photos = this.initializePhotos();
        this.events = this.initializeEvents();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeAnimations();
        this.loadStoredData();
        this.renderInitialContent();
    }

    // Pet Data Initialization
    initializePets() {
        return [
            {
                id: 1,
                name: "Buddy",
                species: "dog",
                breed: "Golden Retriever",
                age: "2 years",
                size: "large",
                temperament: "friendly",
                image: "https://kimi-web-img.moonshot.cn/img/wallpapercave.com/f37d834b1904fd4f7d8dd88bc3befb40db008713.jpg",
                description: "Buddy is a gentle giant who loves children and other pets. He's house-trained and knows basic commands.",
                healthStatus: "Excellent",
                specialNeeds: false,
                adoptionFee: 250
            },
            {
                id: 2,
                name: "Whiskers",
                species: "cat",
                breed: "Tabby",
                age: "1 year",
                size: "medium",
                temperament: "calm",
                image: "https://kimi-web-img.moonshot.cn/img/i.redd.it/608dc34194d3e587e127330d4b7d44e020a40e5e.jpg",
                description: "Whiskers is a sweet, quiet cat who enjoys lounging in sunny spots and gentle pets.",
                healthStatus: "Good",
                specialNeeds: false,
                adoptionFee: 150
            },
            {
                id: 3,
                name: "Max",
                species: "dog",
                breed: "Beagle",
                age: "3 years",
                size: "medium",
                temperament: "active",
                image: "https://kimi-web-img.moonshot.cn/img/cf-s3.petcoach.co/4e77de3a53c4d791afdbfa7dcaf36b59bfd9d670.jpg",
                description: "Max is an energetic beagle who loves walks and playtime. Great with kids and other dogs.",
                healthStatus: "Excellent",
                specialNeeds: false,
                adoptionFee: 200
            },
            {
                id: 4,
                name: "Luna",
                species: "cat",
                breed: "Siamese",
                age: "4 years",
                size: "medium",
                temperament: "friendly",
                image: "https://kimi-web-img.moonshot.cn/img/welovecatz.hu/deeb18a343a65aff125ec3518598d307955caed4.jpg",
                description: "Luna is a talkative and affectionate Siamese who loves to be the center of attention.",
                healthStatus: "Good",
                specialNeeds: true,
                adoptionFee: 180
            },
            {
                id: 5,
                name: "Rocky",
                species: "dog",
                breed: "Australian Shepherd",
                age: "1 year",
                size: "large",
                temperament: "active",
                image: "https://kimi-web-img.moonshot.cn/img/www.greencrossvets.com.au/fbdb50fa7d72c6cc301b5af48746411f262935c5.jpg",
                description: "Rocky is a smart, high-energy Aussie who needs an active family and mental stimulation.",
                healthStatus: "Excellent",
                specialNeeds: false,
                adoptionFee: 300
            },
            {
                id: 6,
                name: "Bella",
                species: "cat",
                breed: "Persian",
                age: "5 years",
                size: "large",
                temperament: "calm",
                image: "https://kimi-web-img.moonshot.cn/img/moderncat.com/e1dd26d6bd5f5787f48e820a4d0380d12e8d80c5.jpg",
                description: "Bella is a gentle Persian who enjoys quiet environments and regular grooming sessions.",
                healthStatus: "Good",
                specialNeeds: true,
                adoptionFee: 220
            },
            {
                id: 7,
                name: "Charlie",
                species: "dog",
                breed: "Dachshund",
                age: "6 months",
                size: "small",
                temperament: "friendly",
                image: "https://kimi-web-img.moonshot.cn/img/thenoblepaw.com/aaaafbda4e108f39485042265dec2f2097758491.jpg",
                description: "Charlie is a playful puppy who loves to cuddle and explore. Great for apartment living.",
                healthStatus: "Excellent",
                specialNeeds: false,
                adoptionFee: 280
            },
            {
                id: 8,
                name: "Shadow",
                species: "cat",
                breed: "Ragdoll",
                age: "2 years",
                size: "large",
                temperament: "calm",
                image: "https://kimi-web-img.moonshot.cn/img/upload.wikimedia.org/93020c2839b63c53b6f0ff4d55d9a4a3d97f7203.jpg",
                description: "Shadow is a docile Ragdoll who loves to be held and will follow you around the house.",
                healthStatus: "Excellent",
                specialNeeds: false,
                adoptionFee: 200
            }
        ];
    }

    initializePhotos() {
        return [
            {
                id: 1,
                url: "https://kimi-web-img.moonshot.cn/img/static.boredpanda.com/719ee119df9edc0b33662b330fb886c0f78e1146.jpg",
                title: "Before & After Grooming",
                author: "Sarah M.",
                likes: 45,
                category: "grooming"
            },
            {
                id: 2,
                url: "https://kimi-web-img.moonshot.cn/img/www.americanhumane.org/cc50c154efa6c09bea6c505ba9d3566c66ba9405.jpg",
                title: "Best Friends",
                author: "Mike R.",
                likes: 62,
                category: "cute"
            },
            {
                id: 3,
                url: "https://kimi-web-img.moonshot.cn/img/www.rescueright.org/20f8cc041aa21431b060f3c5f9613fb121cc297f.jpg",
                title: "New Beginnings",
                author: "Lisa K.",
                likes: 38,
                category: "adoption"
            }
        ];
    }

    initializeEvents() {
        return [
            {
                id: 1,
                title: "Annual Pet Adoption Fair",
                date: "2025-11-15",
                time: "10:00 AM - 4:00 PM",
                location: "Central Park",
                description: "Meet over 50 adoptable pets from local shelters",
                type: "adoption"
            },
            {
                id: 2,
                title: "Dog Show Competition",
                date: "2025-11-22",
                time: "9:00 AM - 6:00 PM",
                location: "Fairgrounds",
                description: "Annual dog show with agility and beauty contests",
                type: "competition"
            }
        ];
    }

    // Pet Search and Filter Functions
    filterPets() {
        let filteredPets = this.pets;

        if (this.currentFilters.species !== 'all') {
            filteredPets = filteredPets.filter(pet => pet.species === this.currentFilters.species);
        }
        if (this.currentFilters.age !== 'all') {
            filteredPets = filteredPets.filter(pet => this.matchesAgeFilter(pet.age, this.currentFilters.age));
        }
        if (this.currentFilters.size !== 'all') {
            filteredPets = filteredPets.filter(pet => pet.size === this.currentFilters.size);
        }
        if (this.currentFilters.temperament !== 'all') {
            filteredPets = filteredPets.filter(pet => pet.temperament === this.currentFilters.temperament);
        }

        return filteredPets;
    }

    matchesAgeFilter(petAge, filterAge) {
        const ageNum = parseInt(petAge);
        switch (filterAge) {
            case 'puppy': return ageNum <= 1;
            case 'young': return ageNum > 1 && ageNum <= 3;
            case 'adult': return ageNum > 3 && ageNum <= 7;
            case 'senior': return ageNum > 7;
            default: return true;
        }
    }

    renderPetCards(pets = this.pets) {
        const container = document.getElementById('pet-cards');
        if (!container) return;

        container.innerHTML = pets.map(pet => `
            <div class="pet-card bg-stone-100 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105">
                <div class="relative">
                    <img src="${pet.image}" alt="${pet.name}" class="w-full h-48 object-cover">
                    <div class="absolute top-2 right-2 bg-amber-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                        ${pet.species.toUpperCase()}
                    </div>
                </div>
                <div class="p-4">
                    <h3 class="text-xl font-bold text-amber-800 mb-2">${pet.name}</h3>
                    <p class="text-amber-700 mb-1"><span class="font-semibold">Breed:</span> ${pet.breed}</p>
                    <p class="text-amber-700 mb-1"><span class="font-semibold">Age:</span> ${pet.age}</p>
                    <p class="text-amber-700 mb-1"><span class="font-semibold">Size:</span> ${pet.size}</p>
                    <p class="text-amber-700 mb-3"><span class="font-semibold">Health:</span> ${pet.healthStatus}</p>
                    <p class="text-amber-600 text-sm mb-4">${pet.description}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-2xl font-bold text-amber-600">$${pet.adoptionFee}</span>
                        <button onclick="pawtopia.showPetDetails(${pet.id})" 
                                class="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg transition-colors duration-200">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    showPetDetails(petId) {
        const pet = this.pets.find(p => p.id === petId);
        if (!pet) return;

        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
        modal.innerHTML = `
            <div class="bg-stone-100 rounded-lg max-w-2xl w-full max-h-screen overflow-y-auto">
                <div class="relative">
                    <img src="${pet.image}" alt="${pet.name}" class="w-full h-64 object-cover">
                    <button onclick="this.parentElement.parentElement.parentElement.remove()" 
                            class="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                <div class="p-6">
                    <h2 class="text-3xl font-bold text-amber-800 mb-4">${pet.name}</h2>
                    <div class="grid grid-cols-2 gap-4 mb-4">
                        <div><span class="font-semibold text-amber-700">Breed:</span> ${pet.breed}</div>
                        <div><span class="font-semibold text-amber-700">Age:</span> ${pet.age}</div>
                        <div><span class="font-semibold text-amber-700">Size:</span> ${pet.size}</div>
                        <div><span class="font-semibold text-amber-700">Temperament:</span> ${pet.temperament}</div>
                    </div>
                    <p class="text-amber-600 mb-4">${pet.description}</p>
                    <div class="bg-stone-50 p-4 rounded-lg mb-4">
                        <h4 class="font-semibold text-amber-800 mb-2">Health Information</h4>
                        <p class="text-amber-700">Status: ${pet.healthStatus}</p>
                        <p class="text-amber-700">Special Needs: ${pet.specialNeeds ? 'Yes' : 'No'}</p>
                    </div>
                    <div class="flex justify-between items-center">
                        <span class="text-3xl font-bold text-amber-600">Adoption Fee: $${pet.adoptionFee}</span>
                        <button onclick="pawtopia.startAdoption(${pet.id})" 
                                class="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg text-lg font-semibold transition-colors duration-200">
                            Start Adoption Process
                        </button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    startAdoption(petId) {
        const pet = this.pets.find(p => p.id === petId);
        alert(`Adoption application for ${pet.name} will be available soon! Please contact us at (555) 123-PETS or visit our shelter.`);
    }

    // Calendar and Appointment Functions
    generateCalendar(month, year) {
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const today = new Date();
        
        let calendar = '<div class="grid grid-cols-7 gap-1 mb-4">';
        
        // Day headers
        const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        dayHeaders.forEach(day => {
            calendar += `<div class="text-center font-semibold text-amber-700 p-2">${day}</div>`;
        });
        
        // Empty cells for days before month starts
        for (let i = 0; i < firstDay; i++) {
            calendar += '<div class="p-2"></div>';
        }
        
        // Days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const isToday = date.toDateString() === today.toDateString();
            const isPast = date < today;
            const isWeekend = date.getDay() === 0 || date.getDay() === 6;
            
            let dayClass = 'p-2 text-center cursor-pointer rounded hover:bg-amber-100 transition-colors duration-200';
            if (isToday) dayClass += ' bg-amber-200 font-bold';
            if (isPast) dayClass += ' text-gray-400 cursor-not-allowed';
            if (isWeekend) dayClass += ' text-amber-600';
            
            calendar += `<div class="${dayClass}" onclick="pawtopia.selectDate(${year}, ${month}, ${day})">${day}</div>`;
        }
        
        calendar += '</div>';
        return calendar;
    }

    selectDate(year, month, day) {
        const selectedDate = new Date(year, month, day);
        const today = new Date();
        
        if (selectedDate < today) {
            alert('Please select a future date for appointments.');
            return;
        }
        
        const dateStr = selectedDate.toLocaleDateString();
        alert(`Selected date: ${dateStr}. Appointment booking form will open.`);
    }

    // Photo Gallery Functions
    renderPhotoGallery() {
        const container = document.getElementById('photo-gallery');
        if (!container) return;

        container.innerHTML = this.photos.map(photo => `
            <div class="photo-item bg-stone-100 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
                <img src="${photo.url}" alt="${photo.title}" class="w-full h-48 object-cover">
                <div class="p-4">
                    <h3 class="font-semibold text-amber-800 mb-2">${photo.title}</h3>
                    <p class="text-amber-600 text-sm mb-3">By ${photo.author}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-amber-700">❤️ ${photo.likes} likes</span>
                        <button onclick="pawtopia.likePhoto(${photo.id})" 
                                class="bg-amber-600 hover:bg-amber-700 text-white px-3 py-1 rounded text-sm transition-colors duration-200">
                            Like
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    likePhoto(photoId) {
        const photo = this.photos.find(p => p.id === photoId);
        if (photo) {
            photo.likes++;
            this.renderPhotoGallery();
            this.showNotification('Photo liked! ❤️');
        }
    }

    // Event Functions
    renderEvents() {
        const container = document.getElementById('events-list');
        if (!container) return;

        container.innerHTML = this.events.map(event => `
            <div class="event-item bg-stone-100 rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300">
                <div class="flex justify-between items-start mb-4">
                    <h3 class="text-xl font-bold text-amber-800">${event.title}</h3>
                    <span class="bg-amber-200 text-amber-800 px-2 py-1 rounded-full text-sm">${event.type}</span>
                </div>
                <div class="text-amber-700 mb-2">
                    <p><span class="font-semibold">Date:</span> ${new Date(event.date).toLocaleDateString()}</p>
                    <p><span class="font-semibold">Time:</span> ${event.time}</p>
                    <p><span class="font-semibold">Location:</span> ${event.location}</p>
                </div>
                <p class="text-amber-600 mb-4">${event.description}</p>
                <button onclick="pawtopia.registerEvent(${event.id})" 
                        class="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg transition-colors duration-200">
                    Register Now
                </button>
            </div>
        `).join('');
    }

    registerEvent(eventId) {
        const event = this.events.find(e => e.id === eventId);
        alert(`Registration for "${event.title}" will open soon! We'll notify you when registration begins.`);
    }

    // Notification System
    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 transition-all duration-300 ${
            type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
        }`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Animation Initialization
    initializeAnimations() {
        // Initialize scroll animations
        if (typeof anime !== 'undefined') {
            anime({
                targets: '.fade-in-up',
                translateY: [30, 0],
                opacity: [0, 1],
                duration: 800,
                delay: anime.stagger(100),
                easing: 'easeOutQuart'
            });
        }

        // Initialize typewriter effect for hero text
        if (typeof Typed !== 'undefined' && document.getElementById('hero-typed')) {
            new Typed('#hero-typed', {
                strings: ['Find Your Perfect Companion', 'Build Lasting Friendships', 'Create Happy Memories'],
                typeSpeed: 50,
                backSpeed: 30,
                backDelay: 2000,
                loop: true
            });
        }
    }

    // Event Listeners Setup
    setupEventListeners() {
        // Filter change listeners
        document.addEventListener('change', (e) => {
            if (e.target.matches('.pet-filter')) {
                this.currentFilters[e.target.dataset.filter] = e.target.value;
                this.renderPetCards(this.filterPets());
            }
        });

        // Search functionality
        const searchInput = document.getElementById('pet-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const searchTerm = e.target.value.toLowerCase();
                const filteredPets = this.pets.filter(pet => 
                    pet.name.toLowerCase().includes(searchTerm) ||
                    pet.breed.toLowerCase().includes(searchTerm) ||
                    pet.description.toLowerCase().includes(searchTerm)
                );
                this.renderPetCards(filteredPets);
            });
        }

        // Smooth scrolling for navigation
        document.addEventListener('click', (e) => {
            if (e.target.matches('a[href^="#"]')) {
                e.preventDefault();
                const target = document.querySelector(e.target.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    }

    // Local Storage Functions
    saveToStorage(key, data) {
        localStorage.setItem(`pawtopia_${key}`, JSON.stringify(data));
    }

    loadFromStorage(key) {
        const data = localStorage.getItem(`pawtopia_${key}`);
        return data ? JSON.parse(data) : null;
    }

    loadStoredData() {
        const storedAppointments = this.loadFromStorage('appointments');
        if (storedAppointments) {
            this.appointments = storedAppointments;
        }
    }

    renderInitialContent() {
        // Render pets on index page
        if (document.getElementById('pet-cards')) {
            this.renderPetCards();
        }

        // Render photo gallery
        if (document.getElementById('photo-gallery')) {
            this.renderPhotoGallery();
        }

        // Render events
        if (document.getElementById('events-list')) {
            this.renderEvents();
        }

        // Initialize calendar if present
        const calendarContainer = document.getElementById('calendar-container');
        if (calendarContainer) {
            const today = new Date();
            calendarContainer.innerHTML = this.generateCalendar(today.getMonth(), today.getFullYear());
        }
    }
}

// React integration
window.Pawtopia = Pawtopia;
window.initPawtopia = function () {
    if (!window.pawtopia) window.pawtopia = new Pawtopia();
};
window.formatDate = formatDate;
window.generateId = generateId;

// Utility Functions
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}