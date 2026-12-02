import { readFile, writeFile } from 'node:fs/promises';

// Recursively sorts object keys alphabetically while leaving arrays intact
function sortJsonKeys(data) {
    if (Array.isArray(data)) {
        return data.map(sortJsonKeys);
    }

    if (data !== null && typeof data === 'object') {
        return Object.keys(data)
            .sort((a, b) => a.localeCompare(b))
            .reduce((sortedObj, key) => {
                sortedObj[key] = sortJsonKeys(data[key]);
                return sortedObj;
            }, {});
    }

    return data;
}

async function processJsonFile(inputPath, outputPath) {
    try {
        // 1. Read the raw JSON file
        const rawData = await readFile(inputPath, 'utf8');

        // 2. Parse into a JavaScript object
        const parsedData = JSON.parse(rawData);

        // 3. Alphabetically sort the keys
        const sortedData = sortJsonKeys(parsedData);

        // 4. Write the formatted JSON to a new file (2-space indentation)
        await writeFile(outputPath, JSON.stringify(sortedData, null, 2), 'utf8');

        console.log(`Successfully wrote sorted JSON to ${outputPath}`);
    } catch (error) {
        console.error('Error processing JSON file:', error);
    }
}

// Run the function
processJsonFile('./data/items.json', './data/sorted-items.json');