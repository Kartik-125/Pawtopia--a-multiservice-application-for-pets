
        // Initialize before/after gallery
        document.addEventListener('DOMContentLoaded', function() {
            new Splide('#before-after-gallery', {
                type: 'loop',
                perPage: 3,
                perMove: 1,
                gap: '2rem',
                autoplay: true,
                interval: 4000,
                breakpoints: {
                    1024: { perPage: 2 },
                    640: { perPage: 1 }
                }
            }).mount();

            // Form submission
            document.getElementById('grooming-booking-form').addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Grooming appointment request submitted! We will contact you within 24 hours to confirm your appointment and provide final pricing based on your pet's size and needs.');
            });
        });

        function selectService(serviceType) {
            document.getElementById('service-select').value = serviceType;
            document.querySelector('#grooming-booking-form').scrollIntoView({ behavior: 'smooth' });
        }

        function selectStylist(stylistName) {
            document.getElementById('stylist-select').value = stylistName;
            document.querySelector('#grooming-booking-form').scrollIntoView({ behavior: 'smooth' });
        }
    