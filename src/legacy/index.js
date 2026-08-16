
        // Initialize success stories carousel
        document.addEventListener('DOMContentLoaded', function() {
            new Splide('#success-stories', {
                type: 'loop',
                perPage: 3,
                perMove: 1,
                gap: '2rem',
                autoplay: true,
                interval: 5000,
                breakpoints: {
                    1024: { perPage: 2 },
                    640: { perPage: 1 }
                }
            }).mount();
        });
    