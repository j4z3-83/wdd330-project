import { hamburgerButton } from "./HamburgerButton.mjs";

hamburgerButton();

const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.getElementById('closeModal');
const filterButtons = document.querySelectorAll('.filter-btn');

let allTrades = [];
let selectedBiome = 'plains'; // Default outfit

closeModal.addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
});

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        selectedBiome = button.dataset.biome;
        displayTrades(allTrades);
    });
});

function getVillagerImage(professionTitle, biome) {
    const cleanProf = professionTitle.toLowerCase().replace(/\s+/g, '-');
    // Wandering Trader doesn't have biome outfits
    if (cleanProf.includes('wandering')) {
        return `./images/trades/wandering-trader.webp`;
    }
    // Format: ./images/trades/desert-armorer.webp
    return `./images/trades/${biome}-${cleanProf}.webp`;
}

function displayTrades(items) {
    const tradeCard = document.getElementById('tradeCard');
    tradeCard.innerHTML = '';

    items.forEach(entry => {
        const item = document.createElement('div');
        const image = document.createElement('img');
        const title = entry.profession || entry.name || 'Villager Trade';
        const imagePath = getVillagerImage(title, selectedBiome);

        item.classList.add('trade-entry');
        image.classList.add('trade-image');

        image.src = imagePath;
        image.alt = `${selectedBiome} ${title}`;
        image.loading = 'lazy';

        // Fallback to plains image if a specific biome image is missing
        image.onerror = () => {
            if (selectedBiome !== 'plains') {
                image.src = getVillagerImage(title, 'plains');
            }
        };

        item.innerHTML = `
        <h3>${title}</h3>
        ${entry.level ? `<p>Level: ${entry.level}</p>` : ''}
        `;

        item.appendChild(image);

        item.addEventListener('click', () => {
            const modalImagePath = getVillagerImage(title, selectedBiome);
            modalContent.innerHTML = `
            <h2>${title} (${selectedBiome.charAt(0).toUpperCase() + selectedBiome.slice(1)})</h2>
            <img src="${modalImagePath}" alt="${selectedBiome} ${title}" class="modal-image">
            <pre>${JSON.stringify(entry, null, 2)}</pre>
            `;
            modal.showModal();
        });

        tradeCard.appendChild(item);
    });
}

async function getData() {
    const url = `https://api.astroworldmc.com/api/v1/trades`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        const items = Array.isArray(data) ? data : (data.data);

        items.sort((a, b) => (a.profession || a.name || '').localeCompare(b.profession || b.name || ''));
        allTrades = items;

        displayTrades(allTrades);
    } catch (error) {
        console.error('Error fetching API:', error);
    }
}

getData();
