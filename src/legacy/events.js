
        // Event data
        const events = [
            {
                id: 1,
                title: "Annual Pet Adoption Fair",
                date: "2025-11-15",
                time: "10:00 AM - 4:00 PM",
                location: "Central Park",
                type: "adoption",
                description: "Meet over 50 adoptable pets from local shelters. Food trucks, games, and family fun!",
                capacity: 500,
                registered: 234
            },
            {
                id: 2,
                title: "Dog Show Competition",
                date: "2025-11-22",
                time: "9:00 AM - 6:00 PM",
                location: "Fairgrounds Arena",
                type: "competition",
                description: "Annual dog show with agility, obedience, and beauty contests. Prizes for winners!",
                capacity: 200,
                registered: 89
            },
            {
                id: 3,
                title: "Pet Photography Workshop",
                date: "2025-11-29",
                time: "2:00 PM - 5:00 PM",
                location: "Community Center",
                type: "workshop",
                description: "Learn to capture perfect pet photos with professional photographer Sarah Johnson.",
                capacity: 30,
                registered: 18
            },
            {
                id: 4,
                title: "Charity Dog Walk",
                date: "2025-12-06",
                time: "8:00 AM - 12:00 PM",
                location: "Riverside Trail",
                type: "charity",
                description: "5K walk to raise funds for local animal shelters. Registration includes t-shirt and goodie bag!",
                capacity: 300,
                registered: 156
            },
            {
                id: 5,
                title: "Holiday Pet Costume Contest",
                date: "2025-12-20",
                time: "1:00 PM - 4:00 PM",
                location: "Downtown Plaza",
                type: "contest",
                description: "Festive costume contest with prizes for cutest, funniest, and most creative outfits!",
                capacity: 100,
                registered: 67
            },
            {
                id: 6,
                title: "New Year Pet Wellness Check",
                date: "2026-01-10",
                time: "9:00 AM - 3:00 PM",
                location: "Pawtopia Clinic",
                type: "health",
                description: "Free wellness checks and health screenings for the new year. Limited spots available!",
                capacity: 50,
                registered: 23
            }
        ];

        // Initialize page
        document.addEventListener('DOMContentLoaded', function() {
            renderUpcomingEvents();
            generateCalendar();
            startCountdown();
        });

        // Countdown timer
        function startCountdown() {
            const eventDate = new Date('2025-11-15T10:00:00').getTime();
            
            const timer = setInterval(function() {
                const now = new Date().getTime();
                const distance = eventDate - now;
                
                const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);
                
                document.getElementById('days').textContent = days.toString().padStart(2, '0');
                document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
                document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
                document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
                
                if (distance < 0) {
                    clearInterval(timer);
                    document.querySelector('.countdown-timer').innerHTML = '<h2 class="text-3xl font-bold">Event is Live!</h2>';
                }
            }, 1000);
        }

        // Generate calendar
        function generateCalendar() {
            const calendarGrid = document.getElementById('calendar-grid');
            const today = new Date();
            const currentMonth = today.getMonth();
            const currentYear = today.getFullYear();
            
            const firstDay = new Date(currentYear, currentMonth, 1).getDay();
            const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
            
            let calendarHTML = '';
            
            // Empty cells for days before month starts
            for (let i = 0; i < firstDay; i++) {
                calendarHTML += '<div class="p-3"></div>';
            }
            
            // Days of the month
            for (let day = 1; day <= daysInMonth; day++) {
                const dateStr = `${currentYear}-${(currentMonth + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
                const hasEvent = events.some(event => event.date === dateStr);
                const isToday = day === today.getDate();
                
                let dayClass = 'calendar-day p-3 text-center cursor-pointer rounded-lg transition-colors duration-200';
                if (isToday) dayClass += ' bg-amber-200 font-bold';
                if (hasEvent) dayClass += ' has-event';
                
                calendarHTML += `<div class="${dayClass}" onclick="selectDate('${dateStr}')">${day}</div>`;
            }
            
            calendarGrid.innerHTML = calendarHTML;
        }

        // Select date and show events
        function selectDate(dateStr) {
            // Remove previous selection
            document.querySelectorAll('.calendar-day').forEach(day => {
                day.classList.remove('selected');
            });
            
            // Add selection to clicked date
            event.target.classList.add('selected');
            
            const selectedEvents = events.filter(event => event.date === dateStr);
            const eventDetails = document.getElementById('event-details');
            
            if (selectedEvents.length > 0) {
                eventDetails.innerHTML = selectedEvents.map(event => `
                    <div class="mb-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
                        <h4 class="font-bold text-amber-800 mb-2">${event.title}</h4>
                        <p class="text-amber-600 text-sm mb-2">${event.time} at ${event.location}</p>
                        <p class="text-rich-brown text-sm mb-3">${event.description}</p>
                        <div class="flex justify-between items-center text-xs">
                            <span class="text-sage-green">${event.registered}/${event.capacity} registered</span>
                            <button onclick="registerEvent(${event.id})" class="text-amber-600 hover:text-amber-800 font-semibold">
                                Register
                            </button>
                        </div>
                    </div>
                `).join('');
            } else {
                eventDetails.innerHTML = '<p class="text-rich-brown text-center py-4">No events scheduled for this date</p>';
            }
        }

        // Render upcoming events
        function renderUpcomingEvents() {
            const container = document.getElementById('upcoming-events');
            const upcomingEvents = events.slice(0, 6);
            
            container.innerHTML = upcomingEvents.map(event => `
                <div class="event-card rounded-2xl p-6 shadow-lg border border-amber-200">
                    <div class="flex items-center mb-4">
                        <div class="text-3xl mr-4">${getEventIcon(event.type)}</div>
                        <div>
                            <h3 class="text-xl font-bold text-amber-800">${event.title}</h3>
                            <p class="text-amber-600">${new Date(event.date).toLocaleDateString()}</p>
                        </div>
                    </div>
                    
                    <div class="space-y-2 mb-4">
                        <p class="text-rich-brown"><span class="font-semibold">Time:</span> ${event.time}</p>
                        <p class="text-rich-brown"><span class="font-semibold">Location:</span> ${event.location}</p>
                        <p class="text-rich-brown text-sm">${event.description}</p>
                    </div>
                    
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-sm text-sage-green font-semibold">${event.registered}/${event.capacity} registered</span>
                        <span class="bg-amber-200 text-amber-800 px-2 py-1 rounded-full text-xs font-semibold">
                            ${event.type.toUpperCase()}
                        </span>
                    </div>
                    
                    <div class="w-full bg-stone-200 rounded-full h-2 mb-4">
                        <div class="bg-sage-green h-2 rounded-full" style="width: ${(event.registered / event.capacity) * 100}%"></div>
                    </div>
                    
                    <button onclick="registerEvent(${event.id})" 
                            class="w-full bg-amber-600 hover:bg-amber-700 text-white py-2 rounded-lg font-semibold transition-colors duration-200">
                        Register Now
                    </button>
                </div>
            `).join('');
        }

        function getEventIcon(type) {
            const icons = {
                'adoption': '🏠',
                'competition': '🏆',
                'workshop': '🎓',
                'charity': '❤️',
                'contest': '🎭',
                'health': '🏥'
            };
            return icons[type] || '📅';
        }

        function registerEvent(eventId) {
            const event = events.find(e => e.id === eventId);
            if (event) {
                alert(`Registration for "${event.title}" will open soon! We'll notify you when registration begins and send you all the details.`);
            }
        }

        function shareEvent(eventId) {
            const event = events.find(e => e.id === eventId);
            if (event) {
                if (navigator.share) {
                    navigator.share({
                        title: event.title,
                        text: event.description,
                        url: window.location.href
                    });
                } else {
                    const shareUrl = window.location.href;
                    navigator.clipboard.writeText(shareUrl).then(() => {
                        alert('Event link copied to clipboard!');
                    });
                }
            }
        }

        // Form submission
        document.getElementById('event-registration-form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Event registration submitted successfully! You will receive a confirmation email with event details and instructions.');
        });

        // Calendar navigation (placeholder functions)
        function previousMonth() {
            alert('Previous month navigation would be implemented here');
        }

        function nextMonth() {
            alert('Next month navigation would be implemented here');
        }
    