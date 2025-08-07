// Replace with your actual Algolia Application ID and Search-Only API Key
// In a production environment, consider using environment variables for these.
const appID = 'RMZYPN6S15';
const apiKey = '940bd1af415ef55f409ca5357e204c01'; // Use a search-only API key for frontend
const indexName = 'Ecommerce'; // Replace with your actual index name

const client = algoliasearch(appID, apiKey);
const index = client.initIndex(indexName);

const searchInput = document.getElementById('search-input');
const hitsContainer = document.getElementById('hits');

searchInput.addEventListener('input', () => {
    const query = searchInput.value;
    if (query.length > 0) {
        performSearch(query);
    } else {
        hitsContainer.innerHTML = ''; // Clear results if query is empty
    }
});

async function performSearch(query) {
    try {
        const { hits } = await index.search(query);
        displayHits(hits);
    } catch (error) {
        console.error('Error during search:', error);
        hitsContainer.innerHTML = '<p>Error during search. Please try again.</p>';
    }
}

function displayHits(hits) {
    hitsContainer.innerHTML = ''; // Clear previous results
    if (hits.length === 0) {
        hitsContainer.innerHTML = '<p>No results found.</p>';
        return;
    }

    hits.forEach(hit => {
        console.log("Hit object:", hit); // Log the entire hit object for inspection
        const hitElement = document.createElement('div');
        hitElement.classList.add('hit');
        // Customize how you display your hits based on your index's attributes
        // For example, if your records have 'name' and 'description' attributes:
        hitElement.innerHTML = `
            <div class="hit-content">
                ${hit.img ? `<img src="${hit.img}" alt="${hit.title || 'Product Image'}" class="hit-image" onerror="this.onerror=null;this.src='https://via.placeholder.com/100x100?text=No+Image';">` : ''}
                <div class="hit-details">
                    <h2>${hit.title || 'Untitled'}</h2>
                    <p>Brand: ${hit.brand || ''}</p>
                    <div class="prices">
                        ${hit.sold_price ? `<span class="sold-price">Sold Price: ${hit.sold_price}</span>` : ''}
                        ${hit.actual_price ? `<span class="actual-price">Actual Price: ${hit.actual_price}</span>` : ''}
                    </div>
                    ${hit.url ? `<p><a href="${hit.url}" target="_blank" class="buy-link">Buy Now <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a></p>` : ''}
                </div>
            </div>
        `;
        hitsContainer.appendChild(hitElement);
    });
}

// Optional: Perform an initial search when the page loads (e.g., for popular items)
// performSearch(''); // Uncomment to show all results initially or popular items