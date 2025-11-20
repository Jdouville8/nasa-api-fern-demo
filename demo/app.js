import { NasaApiClient } from './nasa-sdk.js';

const NASA_API_KEY = '0VpqOwo33nIw8fTxGJVHkb8XjyQ3tbYH0JPYV0d1';
const client = new NasaApiClient({});

window.fetchAPOD = async function() {
    const date = document.getElementById('date-picker').value;
    const container = document.getElementById('apod-container');
    
    container.innerHTML = '<div class="loading"><div class="spinner"></div>Loading with Fern SDK...</div>';
    
    try {
        // Using the Fern SDK - clean and type-safe!
        const data = await client.getApod({
            api_key: NASA_API_KEY,
            date: date || undefined
        });
        
        displayAPOD(data);
    } catch (error) {
        container.innerHTML = `<div class="error">❌ Error: ${error.message}</div>`;
    }
}

window.fetchToday = function() {
    document.getElementById('date-picker').value = '';
    fetchAPOD();
}

window.displayAPOD = function(data) {
    const container = document.getElementById('apod-container');
    container.innerHTML = `
        <h2 id="apod-title">${data.title}</h2>
        <p id="apod-date">📅 ${data.date}</p>
        ${data.media_type === 'image' 
            ? `<img id="apod-image" src="${data.url}" alt="${data.title}" />`
            : `<iframe width="100%" height="500" src="${data.url}" frameborder="0" allowfullscreen></iframe>`
        }
        <p id="apod-explanation">${data.explanation}</p>
        ${data.copyright ? `<p id="apod-copyright">📷 Copyright: ${data.copyright}</p>` : ''}
    `;
}

// Set max date to today
const today = new Date().toISOString().split('T')[0];
document.getElementById('date-picker').max = today;
document.getElementById('date-picker').value = today;