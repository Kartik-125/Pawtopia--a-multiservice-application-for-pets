
        // Extended photo data for gallery
        const galleryPhotos = [
            {
                id: 1,
                url: "https://kimi-web-img.moonshot.cn/img/www.americanhumane.org/cc50c154efa6c09bea6c505ba9d3566c66ba9405.jpg",
                title: "Best Friends Forever",
                author: "Sarah M.",
                likes: 156,
                category: "cute",
                description: "My two rescue pups cuddling on a lazy Sunday morning"
            },
            {
                id: 2,
                url: "https://kimi-web-img.moonshot.cn/img/static.boredpanda.com/719ee119df9edc0b33662b330fb886c0f78e1146.jpg",
                title: "Before Grooming Day",
                author: "Mike R.",
                likes: 89,
                category: "grooming",
                description: "Rocky's transformation begins!"
            },
            {
                id: 3,
                url: "https://kimi-web-img.moonshot.cn/img/www.rescueright.org/20f8cc041aa21431b060f3c5f9613fb121cc297f.jpg",
                title: "New Family Member",
                author: "Lisa K.",
                likes: 234,
                category: "cute",
                description: "Little Luna's first day home"
            },
            {
                id: 4,
                url: "https://kimi-web-img.moonshot.cn/img/wallpapercave.com/d4982b25251c29798a2bac6e0203c0ccbb030cb9.jpg",
                title: "Hiking Adventure",
                author: "Tom B.",
                likes: 178,
                category: "adventure",
                description: "Buddy conquering the mountain trail"
            },
            {
                id: 5,
                url: "https://kimi-web-img.moonshot.cn/img/static.boredpanda.com/35dd5cbe8494069b0e5777244835e0f9c5a0dec5.jpg",
                title: "Fresh Cut Feeling",
                author: "Emma W.",
                likes: 145,
                category: "grooming",
                description: "Rocky after his deluxe grooming session"
            },
            {
                id: 6,
                url: "https://kimi-web-img.moonshot.cn/img/bestfriends.org/93d3544370a2b7a14c6f43fcda7ebd8633a1f7a0.png",
                title: "Sunday Snuggles",
                author: "Anna L.",
                likes: 312,
                category: "cute",
                description: "Max found the perfect napping spot"
            },
            {
                id: 7,
                url: "https://kimi-web-img.moonshot.cn/img/www.psyeta.org/54b647b029acf3e5a187abc601a88f08ab3adfc3.jpeg",
                title: "Gotcha Day Celebration",
                author: "David M.",
                likes: 198,
                category: "cute",
                description: "One year anniversary of adopting our best friend"
            },
            {
                id: 8,
                url: "https://kimi-web-img.moonshot.cn/img/cdn1.playbarkrun.com/dfd9a751f74568b5914a93f0262cc5dbe2180ab5.jpg",
                title: "Pampered Princess",
                author: "Rachel S.",
                likes: 167,
                category: "grooming",
                description: "Bella after her spa day treatment"
            },
            {
                id: 9,
                url: "https://kimi-web-img.moonshot.cn/img/upload.wikimedia.org/93020c2839b63c53b6f0ff4d55d9a4a3d97f7203.jpg",
                title: "Autumn Leaves",
                author: "Contest Entry",
                likes: 245,
                category: "contest",
                description: "Shadow enjoying the fall colors in our backyard"
            },
            {
                id: 10,
                url: "https://kimi-web-img.moonshot.cn/img/i.redd.it/608dc34194d3e587e127330d4b7d44e020a40e5e.jpg",
                title: "Mischief Managed",
                author: "Chris P.",
                likes: 189,
                category: "funny",
                description: "Whiskers after discovering the toilet paper roll"
            },
            {
                id: 11,
                url: "https://kimi-web-img.moonshot.cn/img/moderncat.com/e1dd26d6bd5f5787f48e820a4d0380d12e8d80c5.jpg",
                title: "Queen of the House",
                author: "Maria G.",
                likes: 276,
                category: "cute",
                description: "Bella ruling her kingdom from the couch"
            },
            {
                id: 12,
                url: "https://kimi-web-img.moonshot.cn/img/thenoblepaw.com/aaaafbda4e108f39485042265dec2f2097758491.jpg",
                title: "Puppy Eyes",
                author: "Kevin T.",
                likes: 334,
                category: "cute",
                description: "Charlie's signature look when he wants treats"
            }
        ];

        let currentFilter = 'all';
        let displayedPhotos = 6;

        // Initialize gallery
        document.addEventListener('DOMContentLoaded', function() {
            renderPhotoGallery();
            setupUploadHandlers();
        });

        function renderPhotoGallery() {
            const container = document.getElementById('photo-gallery');
            const filteredPhotos = currentFilter === 'all' ? 
                galleryPhotos.slice(0, displayedPhotos) : 
                galleryPhotos.filter(photo => photo.category === currentFilter).slice(0, displayedPhotos);

            container.innerHTML = filteredPhotos.map(photo => `
                <div class="photo-card rounded-2xl overflow-hidden shadow-lg border border-amber-200">
                    <div class="relative">
                        <img src="${photo.url}" alt="${photo.title}" class="w-full h-auto object-cover">
                        <div class="absolute top-3 right-3 bg-black bg-opacity-50 text-white px-2 py-1 rounded-full text-xs font-semibold">
                            ${photo.category.toUpperCase()}
                        </div>
                    </div>
                    <div class="p-4">
                        <h3 class="font-bold text-amber-800 mb-2">${photo.title}</h3>
                        <p class="text-amber-600 text-sm mb-3">By ${photo.author}</p>
                        <p class="text-rich-brown text-sm mb-4">${photo.description}</p>
                        <div class="flex justify-between items-center">
                            <div class="flex items-center space-x-4">
                                <button onclick="likePhoto(${photo.id})" class="like-btn flex items-center space-x-1 text-amber-600 hover:text-amber-800 transition-colors">
                                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"></path>
                                    </svg>
                                    <span>${photo.likes}</span>
                                </button>
                                <button onclick="commentPhoto(${photo.id})" class="flex items-center space-x-1 text-amber-600 hover:text-amber-800 transition-colors">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                                    </svg>
                                    <span>Comment</span>
                                </button>
                            </div>
                            <button onclick="sharePhoto(${photo.id})" class="text-amber-600 hover:text-amber-800 transition-colors">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        function filterPhotos(category) {
            currentFilter = category;
            displayedPhotos = 6;
            
            // Update filter buttons
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('bg-amber-600', 'text-white');
                btn.classList.add('bg-white', 'text-amber-600', 'border', 'border-amber-600');
            });
            
            event.target.classList.remove('bg-white', 'text-amber-600', 'border', 'border-amber-600');
            event.target.classList.add('bg-amber-600', 'text-white');
            
            renderPhotoGallery();
        }

        function likePhoto(photoId) {
            const photo = galleryPhotos.find(p => p.id === photoId);
            if (photo) {
                photo.likes++;
                renderPhotoGallery();
                
                // Add visual feedback
                const likeBtn = document.querySelector(`button[onclick="likePhoto(${photoId})"]`);
                likeBtn.classList.add('liked');
                setTimeout(() => likeBtn.classList.remove('liked'), 300);
            }
        }

        function commentPhoto(photoId) {
            const comment = prompt('Add a comment:');
            if (comment && comment.trim()) {
                alert('Comment added! Thank you for engaging with our community.');
            }
        }

        function sharePhoto(photoId) {
            const photo = galleryPhotos.find(p => p.id === photoId);
            if (photo) {
                if (navigator.share) {
                    navigator.share({
                        title: photo.title,
                        text: photo.description,
                        url: window.location.href
                    });
                } else {
                    // Fallback for browsers without Web Share API
                    const shareUrl = window.location.href;
                    navigator.clipboard.writeText(shareUrl).then(() => {
                        alert('Photo link copied to clipboard!');
                    });
                }
            }
        }

        function loadMorePhotos() {
            displayedPhotos += 6;
            renderPhotoGallery();
        }

        function setupUploadHandlers() {
            const uploadArea = document.getElementById('upload-area');
            const fileInput = document.getElementById('photo-upload');

            // Drag and drop handlers
            uploadArea.addEventListener('dragover', (e) => {
                e.preventDefault();
                uploadArea.classList.add('dragover');
            });

            uploadArea.addEventListener('dragleave', () => {
                uploadArea.classList.remove('dragover');
            });

            uploadArea.addEventListener('drop', (e) => {
                e.preventDefault();
                uploadArea.classList.remove('dragover');
                const files = e.dataTransfer.files;
                handleFiles(files);
            });

            // Click to upload
            uploadArea.addEventListener('click', () => {
                fileInput.click();
            });

            fileInput.addEventListener('change', (e) => {
                handleFiles(e.target.files);
            });

            // Form submission
            document.getElementById('photo-form').addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Photo uploaded successfully! It will appear in the gallery after review. Thank you for sharing!');
            });
        }

        function handleFiles(files) {
            if (files.length > 0) {
                alert(`${files.length} photo(s) selected! Fill out the form to share them with the community.`);
            }
        }

        function openContestModal() {
            alert('Contest entry form will open here! You can submit your best autumn-themed pet photos for a chance to win amazing prizes.');
        }
    