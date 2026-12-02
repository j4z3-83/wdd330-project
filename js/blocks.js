import { hamburgerButton } from "./HamburgerButton.mjs";

hamburgerButton();

async function getData() {
        const url = `./data/blocks.json`;
        const blockCard = document.getElementById('blockCard');

    try {
        const response = await fetch(url);
        const data = await response.json();
        const items = Array.isArray(data) ? data : (data.data);

        console.log(data);

        blockCard.innerHTML = '';

        items.forEach(entry => {
            const item = document.createElement('div');
            const image = document.createElement('img');
            const fileName = entry.name.toLowerCase().replace(/\s+/g, '-');
            const imagePath = `https://api.minecraftitems.xyz/api/item/:${entry.name}`;

            item.classList.add('block-entry');
            image.classList.add('block-image');

            image.src = imagePath;
            image.alt = entry.displayName;
            image.loading = 'lazy';




            item.innerHTML = `
            <h3>${entry.displayName}</h3>
            <p>Stack Size: ${entry.stackSize}</p>
            `;

            item.appendChild(image);
            blockCard.appendChild(item);
        });

        
    } catch (error) {
        console.error('Error fetching API:', error);
    }

}

getData();










// apiKey": "mcapi_69baf2380387ed7031f2ff1e69b6eafc730e862612a4b363c8ddf317e75bd7b8",
