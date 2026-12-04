import { hamburgerButton } from "./HamburgerButton.mjs";

hamburgerButton();

const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.getElementById('closeModal');
const filterButtons = document.querySelectorAll('.filter-btn');

let allEnchantments = [];

closeModal.addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
});

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const selectedCategory = button.dataset.category;

        const filtered = selectedCategory === 'all'
            ? allEnchantments
            : allEnchantments.filter(entry => entry.category?.toLowerCase().includes(selectedCategory));

        displayEnchantments(filtered);
    });
});

function displayEnchantments(items) {
    const enchantmentCard = document.getElementById('enchantmentCard');
    enchantmentCard.innerHTML = '';

    items.forEach(entry => {
        const item = document.createElement('div');
        const image = document.createElement('img');
        const imagePath = `./images/enchantments/enchanted-book.gif`;

        item.classList.add('enchantment-entry');
        image.classList.add('enchantment-image');

        image.src = imagePath;
        image.alt = entry.name;
        image.loading = 'lazy';

        item.innerHTML = `
        <h3>${entry.name}</h3>
        <p>Category: ${entry.category}</p>
        `;

        item.appendChild(image);

        item.addEventListener('click', () => {
            const effectList = entry.effectPerLevel?.join('<br>');
            const incompatibleList = entry.incompatibleWith?.join('<br>');
            const obtainList = entry.obtainedFrom?.join('<br>');

            modalContent.innerHTML = `
            <h2>${entry.name}</h2>
            <img src="${imagePath}" alt="${entry.name}" class="modal-image">
            <p><strong>Category:</strong> ${entry.category}</p>
            <p><strong>Description:</strong> ${entry.description}</p>
            <p><strong>Max Level:</strong> ${entry.maxLevel}</p>
            <p><strong>Effect Per Level:<br></strong>${effectList || 'None'}</p>
            <p><strong>Incompatible With:<br></strong>${incompatibleList || 'None'}</p>
            <p><strong>Notes:</strong> ${entry.notes || 'None'}</p>
            <p><strong>Obtain From:<br></strong>${obtainList || 'None'}</p>
            `;
            modal.showModal();
        });

        enchantmentCard.appendChild(item);
    });
}

async function getData() {
    const url = `https://api.astroworldmc.com/api/v1/enchantments`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        const items = Array.isArray(data) ? data : (data.data);

        items.sort((a, b) => a.name.localeCompare(b.name));
        allEnchantments = items;

        displayEnchantments(allEnchantments);
    } catch (error) {
        console.error('Error fetching API:', error);
    }
}

getData();
