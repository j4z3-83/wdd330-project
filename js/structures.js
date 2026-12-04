import { hamburgerButton } from "./HamburgerButton.mjs";

hamburgerButton();

const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.getElementById('closeModal');
const filterButtons = document.querySelectorAll('.filter-btn');

let allStructures = [];

closeModal.addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
});

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const selectedDimension = button.dataset.dimension;

        const filtered = selectedDimension === 'all'
            ? allStructures
            : allStructures.filter(entry => entry.dimension.toLowerCase().includes(selectedDimension));

        displayStructures(filtered);
    });
});

function displayStructures(items) {
    const structureCard = document.getElementById('structureCard');
    structureCard.innerHTML = '';

    items.forEach(entry => {
        const item = document.createElement('div');
        const image = document.createElement('img');
        const fileName = entry.name.toLowerCase().replace(/\s+/g, '-');
        const imagePath = `./images/structures/${fileName}.webp`;

        item.classList.add('structure-entry');
        image.classList.add('structure-image');

        image.src = imagePath;
        image.alt = entry.name;
        image.loading = 'lazy';

        item.innerHTML = `
            <h3>${entry.name}</h3>
            <p>Dimension: ${entry.dimension}</p>
        `;

        item.appendChild(image);

        item.addEventListener('click', () => {
            const featuresList = entry.features.join('<br>');
            const dangersList = entry.dangers.join('<br>');
            const mobsList = entry.hostileMobs.join('<br>');
            const rewardsList = entry.rewards.join('<br>');
            const lootList = entry.loot
                .map(loot => `${(loot.chance * 100).toFixed(0)}% chance ${loot.item} (${loot.count.min} - ${loot.count.max})`)
                .join('<br>');

            modalContent.innerHTML = `
                <h2>${entry.name}</h2>
                <img src="${imagePath}" alt="${entry.name}" class="modal-image">
                <p><strong>Dimension:</strong> ${entry.dimension}</p>
                <p><strong>Features:<br></strong>${featuresList || 'None'}</p>
                <p><strong>Dangers:<br></strong>${dangersList || 'None'}</p>
                <p><strong>Hostile Mobs:<br></strong>${mobsList || 'None'}</p>
                <p><strong>Rewards:<br></strong>${rewardsList || 'None'}</p>
                <p><strong>Loot:<br></strong>${lootList || 'None'}</p>
            `;
            modal.showModal();
        });

        structureCard.appendChild(item);
    });
}

async function getData() {
    const url = `https://api.astroworldmc.com/api/v1/structures`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        allStructures = Array.isArray(data) ? data : data.data;
        allStructures.sort((a, b) => a.name.localeCompare(b.name));

        displayStructures(allStructures);
    } catch (error) {
        console.error('Error fetching API:', error);
    }
}

getData();
