document.addEventListener('DOMContentLoaded', () => {
    // Only run this logic if the map container exists (regions.html)
    const mapContainer = document.getElementById('map');
    const regionListContainer = document.getElementById('regionList');

    if (mapContainer && regionListContainer) {
        
        // 1. Initialize Map
        // Centered on Ethiopia: [9.145, 40.489], zoom level 6
        const map = L.map('map').setView([9.145, 40.489], 6);

        // 2. Add OpenStreetMap Tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 18,
        }).addTo(map);

        // Store markers to associate them with the cards
        const markers = {};

        // 3. Generate Regions & Markers
        // We assume 'regions' array is globally available from data.js
        if (typeof regions !== 'undefined') {
            regions.forEach((region, index) => {
                // --- Create Marker ---
                const marker = L.marker([region.lat, region.lng]).addTo(map);
                
                // Add Popup
                const popupContent = `
                    <div class="popup-title">${region.name}</div>
                    <div class="popup-desc">${region.description}</div>
                `;
                marker.bindPopup(popupContent);
                
                markers[region.name] = marker;

                // --- Create Region Card ---
                const card = document.createElement('div');
                card.className = 'region-item';
                card.innerHTML = `
                    <h3>${region.name}</h3>
                    <p>${region.description.substring(0, 50)}...</p>
                `;

                // Add Click Event to Card
                card.addEventListener('click', () => {
                    // Update Active Style
                    document.querySelectorAll('.region-item').forEach(c => c.classList.remove('active'));
                    card.classList.add('active');

                    // Zoom map to region
                    map.flyTo([region.lat, region.lng], 9, {
                        animate: true,
                        duration: 1.5
                    });

                    // Open popup automatically
                    marker.openPopup();
                });

                regionListContainer.appendChild(card);
            });
        } else {
            console.error("Regions data not found. Please ensure data.js is loaded before map.js");
            regionListContainer.innerHTML = '<p>Error loading region data.</p>';
        }
    }
});
