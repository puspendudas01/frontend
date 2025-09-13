let selectedFile = null;
        let receipts = [];
        let albums = [];
        // Add after existing variable declarations (after let albums = [];)

        // Clerk Configuration
        let clerkInstance = null;
        let currentUser = null;

        // Update authentication UI based on user state
        function updateAuthUI() {
            const signInBtn = document.getElementById('sign-in-btn');
            const userProfileBtn = document.getElementById('user-profile-btn');
            const signOutBtn = document.getElementById('sign-out-btn');
            const userName = document.getElementById('user-name');

            if (currentUser) {
                // User is signed in
                signInBtn.style.display = 'none';
                userProfileBtn.style.display = 'block';
                signOutBtn.style.display = 'block';

                // Display user's first name or email
                const displayName = currentUser.firstName || currentUser.emailAddresses[0]?.emailAddress.split('@')[0] || 'User';
                userName.textContent = displayName;

                // Show protected content
                showProtectedContent();
            } else {
                // User is not signed in
                signInBtn.style.display = 'block';
                userProfileBtn.style.display = 'none';
                signOutBtn.style.display = 'none';

                // Hide protected content
                hideProtectedContent();
            }
        }

        // Show/hide protected content based on auth state
        function showProtectedContent() {
            // Enable upload functionality
            document.querySelector('.upload-section').style.display = 'block';
            document.querySelector('.gallery-section').style.display = 'block';
        }

        function hideProtectedContent() {
            // Keep content visible but show auth prompt when trying to upload
            // This provides better UX than hiding everything
        }

        // Open Clerk sign-in modal
        function openClerkSignIn() {
            document.getElementById('clerk-modal').style.display = 'block';

            if (clerkInstance) {
                clerkInstance.mountSignIn(document.getElementById('clerk-sign-in-container'), {
                    appearance: {
                        theme: {
                            primaryColor: '#4a90e2',
                            colorBackground: '#ffffff',
                            colorText: '#333333'
                        }
                    },
                    afterSignInUrl: window.location.href,
                    afterSignUpUrl: window.location.href
                });
            }
        }

        // Close Clerk modal
        function closeClerkModal() {
            document.getElementById('clerk-modal').style.display = 'none';
            const container = document.getElementById('clerk-sign-in-container');
            container.innerHTML = '';
        }

        // Sign out function
        async function signOut() {
            if (clerkInstance) {
                await clerkInstance.signOut();
                currentUser = null;
                updateAuthUI();
            }
        }

        // Add event listeners for auth buttons
        document.addEventListener('DOMContentLoaded', () => {
            // Initialize Clerk when page loads

        });

        // Sample data
        const sampleReceipts = [
            {
                id: 1,
                title: "McDonald's",
                date: "2024-01-12",
                time: "12:20 PM",
                status: "verified",
                image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y4ZjlmYSIvPjx0ZXh0IHg9IjE1MCIgeT0iMTAwIiBmb250LXNpemU9IjE4IiBmaWxsPSIjNjY2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5NYy5Eb25hbGQncyBSZWNlaXB0PC90ZXh0Pjwvc3ZnPg=="
            },
            {
                id: 2,
                title: "Walmart",
                date: "2024-01-11",
                time: "06:30 PM",
                status: "pending",
                image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y4ZjlmYSIvPjx0ZXh0IHg9IjE1MCIgeT0iMTAwIiBmb250LXNpemU9IjE4IiBmaWxsPSIjNjY2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5XYWxtYXJ0IFJlY2VpcHQ8L3RleHQ+PC9zdmc+"
            },
            {
                id: 3,
                title: "Amazon Fresh",
                date: "2024-01-10",
                time: "11:00 AM",
                status: "verified",
                image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y4ZjlmYSIvPjx0ZXh0IHg9IjE1MCIgeT0iMTAwIiBmb250LXNpemU9IjE4IiBmaWxsPSIjNjY2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5BbWF6b24gRnJlc2g8L3RleHQ+PC9zdmc+"
            }
        ];

        // Initialize sample data
        receipts = [...sampleReceipts];

        // Sample albums
        albums = [
            {
                id: 1,
                title: "Monthly Food Bills",
                receipts: [1, 2]
            },
            {
                id: 2,
                title: "Office Expenses",
                receipts: [3]
            }
        ];

        function testCameraSupport() {
            console.log('Testing camera support...');
            console.log('navigator.mediaDevices:', !!navigator.mediaDevices);
            console.log('getUserMedia support:', !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia));
            console.log('Browser:', navigator.userAgent);

            if (location.protocol !== 'https:' && location.hostname !== 'localhost') {
                alert('⚠️ Camera requires HTTPS or localhost. The camera may not work on HTTP websites.');
            }
        }

        function handleFileUpload(event) {
            const file = event.target.files[0];
            if (file) {
                selectedFile = file;
                const reader = new FileReader();
                reader.onload = function (e) {
                    const preview = document.getElementById('preview-container');
                    preview.innerHTML = `<img src="${e.target.result}" style="max-width: 200px; max-height: 200px; margin: 1rem 0; border-radius: 8px;">`;
                    document.getElementById('upload-btn').disabled = false;
                };
                reader.readAsDataURL(file);
            }
        }

        function uploadReceipt() {
            if (!currentUser) {
                alert('Please sign in to upload receipts.');
                openClerkSignIn();
                return;
            }
            if (!selectedFile) return;

            const title = document.getElementById('receipt-title').value || 'Untitled Receipt';
            const now = new Date();

            const reader = new FileReader();
            reader.onload = function (e) {
                const newReceipt = {
                    id: receipts.length + 1,
                    title: title,
                    date: now.toISOString().split('T')[0],
                    time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    status: 'pending',
                    image: e.target.result
                };

                receipts.push(newReceipt);
                renderGallery();

                // Reset form
                document.getElementById('receipt-title').value = '';
                document.getElementById('preview-container').innerHTML = '';
                document.getElementById('upload-btn').disabled = true;
                selectedFile = null;

                alert('Receipt uploaded successfully!');
            };
            reader.readAsDataURL(selectedFile);
        }

        function renderGallery() {
            const gallery = document.getElementById('gallery-grid');
            gallery.innerHTML = receipts.map(receipt => `
                <div class="receipt-card">
                    <img src="${receipt.image}" alt="${receipt.title}" class="receipt-image">
                    <div class="receipt-info">
                        <h3 class="receipt-title">${receipt.title}</h3>
                        <div class="receipt-meta">
                            Date: ${receipt.date}<br>
                            Time: ${receipt.time}
                        </div>
                        <span class="status-badge ${receipt.status}">
                            ${receipt.status === 'verified' ? '✓ Blockchain Verified' : '⏳ Pending Verification'}
                        </span>
<div class="receipt-actions">
    <button class="view-btn" onclick="viewReceipt(${receipt.id})">View Receipt</button>
    <button class="blockchain-btn" onclick="viewOnBlockchain(${receipt.id})">
        ${receipt.status === 'verified' ? 'View on Blockchain' : 'Verify on Blockchain'}
    </button>
    <button class="delete-btn" onclick="deleteReceipt(${receipt.id})" style="background-color: #dc3545; color: white; border: none; padding: 0.5rem 1rem; border-radius: 6px; cursor: pointer; font-weight: 500; transition: all 0.3s ease; margin-top: 0.5rem;">Delete</button>
</div>
                    </div>
                </div>
            `).join('');

            renderAlbums();
        }

        function renderAlbums() {
            const albumsGrid = document.getElementById('albums-grid');
            albumsGrid.innerHTML = albums.map(album => {
                const albumReceipts = receipts.filter(r => album.receipts.includes(r.id));
                return `
                    <div class="album-card">
                        <h4 class="album-title">${album.title}</h4>
                        <div class="album-preview">
                            ${albumReceipts.slice(0, 3).map(r => `<img src="${r.image}" alt="${r.title}">`).join('')}
                            ${albumReceipts.length > 3 ? `<span>+${albumReceipts.length - 3} more</span>` : ''}
                        </div>
                        <p>${albumReceipts.length} receipt${albumReceipts.length !== 1 ? 's' : ''}</p>
                    </div>
                `;
            }).join('');
        }

        function viewReceipt(id) {
            const receipt = receipts.find(r => r.id === id);
            if (receipt) {
                const modal = document.getElementById('receipt-modal');
                const modalBody = document.getElementById('modal-body');
                modalBody.innerHTML = `
                    <h3>${receipt.title}</h3>
                    <p>Date: ${receipt.date} | Time: ${receipt.time}</p>
                    <img src="${receipt.image}" alt="${receipt.title}" style="max-width: 100%; margin-top: 1rem;">
                `;
                modal.style.display = 'block';
            }
        }

        function viewOnBlockchain(id) {
            document.getElementById('main-content').style.display = 'none';
            document.getElementById('blockchain-page').style.display = 'block';
            document.getElementById('step1').classList.add('active');
        }

        function closeBlockchainPage() {
            document.getElementById('main-content').style.display = 'block';
            document.getElementById('blockchain-page').style.display = 'none';
            // Reset blockchain steps
            document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));
        }

        function closeModal() {
            document.getElementById('receipt-modal').style.display = 'none';
        }

        function connectWallet() {
            // Simulate MetaMask connection
            document.getElementById('wallet-status').innerHTML = 'Connecting to MetaMask...';
            document.getElementById('step1').classList.remove('active');
            document.getElementById('step2').classList.add('active');

            setTimeout(() => {
                document.getElementById('wallet-status').innerHTML = 'Wallet connected! Uploading to IPFS...';
                document.getElementById('step2').classList.remove('active');
                document.getElementById('step3').classList.add('active');

                setTimeout(() => {
                    const hash = '0x' + Math.random().toString(16).substr(2, 40);
                    document.getElementById('wallet-status').innerHTML = 'Smart contract deployed successfully!';
                    document.getElementById('hash-container').style.display = 'block';
                    document.getElementById('transaction-hash').innerHTML = hash;
                }, 2000);
            }, 2000);
        }

        function deleteReceipt(id) {
            if (confirm('Are you sure you want to delete this receipt?')) {
                const index = receipts.findIndex(r => r.id === id);
                if (index !== -1) {
                    receipts.splice(index, 1);
                    renderGallery();
                    renderAlbums();
                }
            }
        }

        function createNewAlbum() {
            document.getElementById('album-modal').style.display = 'block';
            document.getElementById('album-name').value = '';
        }

        function closeAlbumModal() {
            document.getElementById('album-modal').style.display = 'none';
        }

        // Drag and drop for album - removed old drag-drop handlers

        // New drag-drop handlers for dragging receipts to albums
        function makeReceiptsDraggable() {
            const receiptCards = document.querySelectorAll('.receipt-card');
            receiptCards.forEach(card => {
                card.setAttribute('draggable', 'true');
                card.addEventListener('dragstart', (e) => {
                    e.dataTransfer.setData('text/plain', card.querySelector('.view-btn').getAttribute('onclick').match(/\d+/)[0]);
                    e.dataTransfer.effectAllowed = 'move';
                });
            });
        }

        function makeAlbumsDroppable() {
            const albumCards = document.querySelectorAll('.album-card');
            albumCards.forEach(card => {
                card.addEventListener('dragover', (e) => {
                    e.preventDefault();
                    card.style.border = '2px dashed #4a90e2';
                });
                card.addEventListener('dragleave', (e) => {
                    card.style.border = 'none';
                });
                card.addEventListener('drop', (e) => {
                    e.preventDefault();
                    card.style.border = 'none';
                    const receiptId = parseInt(e.dataTransfer.getData('text/plain'));
                    const albumTitle = card.querySelector('.album-title').textContent;
                    addReceiptToAlbum(receiptId, albumTitle);
                });
            });
        }

        function addReceiptToAlbum(receiptId, albumTitle) {
            const album = albums.find(a => a.title === albumTitle);
            if (!album) return;
            if (!album.receipts.includes(receiptId)) {
                album.receipts.push(receiptId);
                renderAlbums();
            }
        }

        // Camera functions
        let cameraStream = null;

        function createAlbum() {
            const albumName = document.getElementById('album-name').value.trim();
            if (!albumName) {
                alert('Please enter an album name.');
                return;
            }
            // Check if album with same name exists
            if (albums.some(a => a.title === albumName)) {
                alert('Album with this name already exists.');
                return;
            }
            const newAlbum = {
                id: albums.length + 1,
                title: albumName,
                receipts: []
            };
            albums.push(newAlbum);
            renderAlbums();
            closeAlbumModal();
            alert('Blank album created successfully! You can now drag receipts into it.');
        }

        function openCameraModal() {
            document.getElementById('camera-modal').style.display = 'block';
            document.getElementById('camera-placeholder').style.display = 'flex';
            document.getElementById('camera-video').style.display = 'none';
            document.getElementById('start-camera-btn').disabled = false;
            document.getElementById('capture-btn').disabled = true;
            document.getElementById('stop-camera-btn').disabled = true;
        }

        function closeCameraModal() {
            stopCamera();
            document.getElementById('camera-modal').style.display = 'none';
        }

        // Update renderGallery and renderAlbums to add drag-drop handlers after rendering
        function renderGallery() {
            const gallery = document.getElementById('gallery-grid');
            gallery.innerHTML = receipts.map(receipt => `
                <div class="receipt-card" draggable="true">
                    <img src="${receipt.image}" alt="${receipt.title}" class="receipt-image">
                    <div class="receipt-info">
                        <h3 class="receipt-title">${receipt.title}</h3>
                        <div class="receipt-meta">
                            Date: ${receipt.date}<br>
                            Time: ${receipt.time}
                        </div>
                        <span class="status-badge ${receipt.status}">
                            ${receipt.status === 'verified' ? '✓ Blockchain Verified' : '⏳ Pending Verification'}
                        </span>
<div class="receipt-actions">
    <button class="view-btn" onclick="viewReceipt(${receipt.id})">View Receipt</button>
    <button class="blockchain-btn" onclick="viewOnBlockchain(${receipt.id})">
        ${receipt.status === 'verified' ? 'View on Blockchain' : 'Verify on Blockchain'}
    </button>
    <button class="delete-btn" onclick="deleteReceipt(${receipt.id})" style="background-color: #dc3545; color: white; border: none; padding: 0.5rem 1rem; border-radius: 6px; cursor: pointer; font-weight: 500; transition: all 0.3s ease; margin-top: 0.5rem;">Delete</button>
</div>
                    </div>
                </div>
            `).join('');
            makeReceiptsDraggable();
            renderAlbums();
        }

        function renderAlbums() {
            const albumsGrid = document.getElementById('albums-grid');
            albumsGrid.innerHTML = albums.map(album => {
                const albumReceipts = receipts.filter(r => album.receipts.includes(r.id));
                return `
                    <div class="album-card" ondragover="event.preventDefault()" ondrop="handleDrop(event, ${album.id})">
                        <h4 class="album-title">${album.title}</h4>
                        <div class="album-preview">
                            ${albumReceipts.slice(0, 3).map(r => `<img src="${r.image}" alt="${r.title}">`).join('')}
                            ${albumReceipts.length > 3 ? `<span>+${albumReceipts.length - 3} more</span>` : ''}
                        </div>
                        <p>${albumReceipts.length} receipt${albumReceipts.length !== 1 ? 's' : ''}</p>
                    </div>
                `;
            }).join('');
            makeAlbumsDroppable();
        }

        function handleDrop(event, albumId) {
            event.preventDefault();
            const receiptId = parseInt(event.dataTransfer.getData('text/plain'));
            const album = albums.find(a => a.id === albumId);
            if (!album) return;
            if (!album.receipts.includes(receiptId)) {
                album.receipts.push(receiptId);
                renderAlbums();
            }
        }

        async function startCamera() {
            try {
                cameraStream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'environment' },
                    audio: false
                });
                const video = document.getElementById('camera-video');
                video.srcObject = cameraStream;
                video.style.display = 'block';
                document.getElementById('camera-placeholder').style.display = 'none';
                document.getElementById('start-camera-btn').disabled = true;
                document.getElementById('capture-btn').disabled = false;
                document.getElementById('stop-camera-btn').disabled = false;
            } catch (error) {
                alert('Camera access denied or not available. Please check your camera permissions.');
                console.error('Camera error:', error);
            }
        }

        function captureImage() {
            const video = document.getElementById('camera-video');
            const canvas = document.createElement('canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.85);

            // Convert dataURL to File object
            const blob = dataURLtoBlob(dataUrl);
            selectedFile = new File([blob], 'captured-receipt.jpg', { type: 'image/jpeg' });

            // Show preview
            const preview = document.getElementById('preview-container');
            preview.innerHTML = `<img src="${dataUrl}" style="max-width: 200px; max-height: 200px; margin: 1rem 0; border-radius: 8px;">`;
            document.getElementById('upload-btn').disabled = false;

            // Close camera modal
            closeCameraModal();

            alert('Image captured successfully! You can now upload it.');
        }

        function stopCamera() {
            if (cameraStream) {
                cameraStream.getTracks().forEach(track => track.stop());
                cameraStream = null;
            }
            const video = document.getElementById('camera-video');
            video.style.display = 'none';
            document.getElementById('camera-placeholder').style.display = 'flex';
            document.getElementById('start-camera-btn').disabled = false;
            document.getElementById('capture-btn').disabled = true;
            document.getElementById('stop-camera-btn').disabled = true;
        }

        function dataURLtoBlob(dataURL) {
            const arr = dataURL.split(',');
            const mime = arr[0].match(/:(.*?);/)[1];
            const bstr = atob(arr[1]);
            let n = bstr.length;
            const u8arr = new Uint8Array(n);
            while (n--) {
                u8arr[n] = bstr.charCodeAt(n);
            }
            return new Blob([u8arr], { type: mime });
        }

        // Initialize gallery with sample data
        renderGallery();

        // Close modal when clicking outside
        window.onclick = function (event) {
            const modal = document.getElementById('receipt-modal');
            const cameraModal = document.getElementById('camera-modal');
            const albumModal = document.getElementById('album-modal');
            const clerkModal = document.getElementById('clerk-modal');

            if (event.target === modal) {
                closeModal();
            }
            if (event.target === cameraModal) {
                closeCameraModal();
            }
            if (event.target === albumModal) {
                closeAlbumModal();
            }
            if (event.target === clerkModal) {
                closeClerkModal();
            }
        }

        // Smooth scrolling for navigation
        document.querySelectorAll('.nav a').forEach(link => {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
        // Clerk Configuration - Updated with your actual key
        // let clerkInstance = null;
        // let currentUser = null;

        // Initialize Clerk with your publishable key
        async function initializeClerk() {
            try {
                // Wait for Clerk to load
                await new Promise((resolve) => {
                    if (window.Clerk) {
                        resolve();
                    } else {
                        const checkClerk = setInterval(() => {
                            if (window.Clerk) {
                                clearInterval(checkClerk);
                                resolve();
                            }
                        }, 100);
                    }
                });

                clerkInstance = window.Clerk;
                await clerkInstance.load();

                // Check if user is already signed in
                currentUser = clerkInstance.user;
                updateAuthUI();

                // Listen for auth state changes
                clerkInstance.addListener(({ user }) => {
                    currentUser = user;
                    updateAuthUI();
                });

                console.log('Clerk initialized successfully');

            } catch (error) {
                console.error('Failed to initialize Clerk:', error);
                document.getElementById('auth-buttons').style.display = 'none';
                document.getElementById('auth-required-message').innerHTML = 'Authentication service temporarily unavailable. Please try refreshing the page.';
            }
        }

        // Update authentication UI based on user state
        function updateAuthUI() {
            const signInBtn = document.getElementById('sign-in-btn');
            const userProfileBtn = document.getElementById('user-profile-btn');
            const signOutBtn = document.getElementById('sign-out-btn');
            const userName = document.getElementById('user-name');

            if (currentUser) {
                // User is signed in
                signInBtn.style.display = 'none';
                userProfileBtn.style.display = 'block';
                signOutBtn.style.display = 'block';

                // Display user's first name or email
                const displayName = currentUser.firstName ||
                    currentUser.emailAddresses[0]?.emailAddress.split('@')[0] ||
                    'User';
                userName.textContent = displayName;

                console.log('User signed in:', displayName);
            } else {
                // User is not signed in
                signInBtn.style.display = 'block';
                userProfileBtn.style.display = 'none';
                signOutBtn.style.display = 'none';

                console.log('No user signed in');
            }
        }

        // Open Clerk sign-in modal
        async function openClerkSignIn() {
            if (!clerkInstance) {
                console.error('Clerk not initialized');
                return;
            }

            try {
                await clerkInstance.openSignIn({
                    // Use the correct Clerk method for opening sign-in
                    appearance: {
                        theme: {
                            primaryColor: '#4a90e2'
                        }
                    }
                });

            } catch (error) {
                console.error('Error opening sign in:', error);
            }
        }

        // Sign out function
        async function signOut() {
            if (!clerkInstance) {
                console.error('Clerk not initialized');
                return;
            }

            try {
                await clerkInstance.signOut();
                currentUser = null;
                updateAuthUI();
                console.log('User signed out');
            } catch (error) {
                console.error('Error signing out:', error);
            }
        }

        // Initialize when DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(() => {
                initializeClerk();
            }, 500);
            // Auth button event listeners
            document.getElementById('sign-in-btn')?.addEventListener('click', openClerkSignIn);
            document.getElementById('sign-out-btn')?.addEventListener('click', signOut);

            // User profile button
            document.getElementById('user-profile-btn')?.addEventListener('click', () => {
                if (currentUser) {
                    alert(`Signed in as: ${currentUser.emailAddresses[0]?.emailAddress || 'User'}`);
                }
            });
        });