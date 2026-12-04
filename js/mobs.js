import { hamburgerButton } from "./HamburgerButton.mjs";

hamburgerButton();

const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.getElementById('closeModal');
const filterButtons = document.querySelectorAll('.filter-btn');

let allMobs = [];

closeModal.addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
});

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Highlight the active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const selectedType = button.dataset.type;

        const filtered = selectedType === 'all'
            ? allMobs
            : allMobs.filter(entry => entry.type?.toLowerCase().includes(selectedType));

        displayMobs(filtered);
    });
});

function displayMobs(items) {
    const mobCard = document.getElementById('mobCard');
    mobCard.innerHTML = '';

    items.forEach(entry => {
        const item = document.createElement('div');
        const image = document.createElement('img');
        const fileName = entry.name.toLowerCase().replace(/\s+/g, '-');
        const imagePath = `./images/mobs/${fileName}.webp`;

        item.classList.add('mob-entry');
        image.classList.add('mob-image');

        image.src = imagePath;
        image.alt = entry.name;
        image.loading = 'lazy';

        item.innerHTML = `
        <h3>${entry.name}</h3>
        <p>Type: ${entry.type}</p>
        `;

        item.appendChild(image);

        item.addEventListener('click', () => {
            const dropsList = entry.drops
                .map(drop => `${drop.chance}% chance ${drop.item} (${drop.count.min} - ${drop.count.max})`)
                .join('<br>');
            const biomesList = entry.spawnBiomes
                .join('<br>');

            modalContent.innerHTML = `
            <h2>${entry.name}</h2>
            <img src="${imagePath}" alt="${entry.name}" class="modal-image">
            <p><strong>HP:</strong> ${entry.hp}</p>
            <p><strong>Breedable:</strong> ${entry.breedable}</p>
            ${entry.breedable ? `<p><strong>Breeding item:</strong> ${entry.breedingItem}</p>` : ''}
            <p><strong>Spawn Biomes:<br></strong>${biomesList || 'None'}</p>
            <p><strong>XP drop:</strong> ${entry.xpDrop.min} - ${entry.xpDrop.max}</p>
            <p><strong>Item drops:<br></strong>${dropsList || 'None'}</p>
            `;
            modal.showModal();
        });

        mobCard.appendChild(item);
    });
}

async function getData() {
    const liveUrl = `https://astroworldmc.com`;
    const localBackupUrl = `./data/mobs-api.json`;

    try {
        let response;
        try {
            response = await fetch(liveUrl);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
        } catch {
            response = await fetch(localBackupUrl);
        }

        const data = await response.json();
        const items = Array.isArray(data) ? data : (data.data);

        items.sort((a, b) => a.name.localeCompare(b.name));
        allMobs = items;

        displayMobs(allMobs);
    } catch (error) {
        console.error('Error loading mobs:', error);
    }
}

getData();
