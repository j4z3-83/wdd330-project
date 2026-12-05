import { hamburgerButton } from "./HamburgerButton.mjs";

hamburgerButton();

const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.getElementById('closeModal');
const itemCard = document.getElementById('itemCard');
const searchInput = document.getElementById('searchInput');

let allItems = [];

closeModal.addEventListener('click', () => modal.close());

modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
});

async function getData() {
    const url = `./data/items.json`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        allItems = Array.isArray(data) ? data : data.data;

        renderItems(allItems);
    } catch (error) {
        console.error('Error fetching API:', error);
    }
}

function renderItems(itemsToRender) {
    itemCard.innerHTML = '';

    itemsToRender.forEach(entry => {
        const item = document.createElement('div');
        const image = document.createElement('img');
        const imagePath = `https://api.minecraftitems.xyz/api/item/${entry.name}`;

        item.classList.add('mob-entry');
        image.classList.add('mob-image');

        image.src = imagePath;
        image.alt = entry.name;
        image.loading = 'lazy';

        item.innerHTML = `<h3>${entry.displayName}</h3>`;
        item.appendChild(image);

        item.addEventListener('click', () => {
            modalContent.innerHTML = `
                <h2>${entry.name}</h2>
                <img src="${imagePath}" alt="${entry.name}" class="modal-image">
                <p><strong>Durability:</strong> ${entry.durability}</p>
                ${entry.foodValue ? `<p><strong>Hunger Value:</strong> ${entry.foodValue.hunger}</p>` : ''}
                ${entry.foodValue ? `<p><strong>Saturation Value:</strong> ${entry.foodValue.saturation}</p>` : ''}
                ${entry.fuelValue ? `<p><strong>Fuel Value:</strong> ${entry.fuelValue}</p>` : ''}
                ${entry.enchantable ? `<p><strong>Enchantable:</strong> ${entry.enchantable}</p>` : ''}
                <p><strong>Notes:</strong> ${entry.notes}</p>
            `;
            modal.showModal();
        });

        itemCard.appendChild(item);
    });
}

// Filter items whenever the user types in the input box
searchInput.addEventListener('input', (e) => {
    // Split user string into lowercase words, removing extra spaces
    const userWords = e.target.value.toLowerCase().trim().split(/\s+/).filter(Boolean);

    // If the search bar is empty, show all items
    if (userWords.length === 0) {
        renderItems(allItems);
        return;
    }

    // Keep items where at least one word in userWords matches a word in entry.type
    const filteredItems = allItems.filter(entry =>
        Array.isArray(entry.type) &&
        userWords.some(word =>
            entry.type.some(t => t.toLowerCase() === word)
        )
    );

    renderItems(filteredItems);
});

getData();
