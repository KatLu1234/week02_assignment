document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    const searchByNameButton = document.getElementById('search-by-name-button');
    const searchByIdButton = document.getElementById('search-by-id-button');
    const findDuplicatesButton = document.getElementById('find-duplicates-button');
    const resultsList = document.getElementById('results-list');
    const executionTimeEl = document.getElementById('execution-time');
    const productDetailsEl = document.getElementById('product-details');
    const loader = document.querySelector('.loader');
    const noResults = document.getElementById('no-results');

    let debounceTimeout;

    searchInput.addEventListener('input', () => {
        clearTimeout(debounceTimeout);
        debounceTimeout = setTimeout(() => {
            const query = searchInput.value.trim();
            if (!query) {
                clearResults();
            }
        }, 300);
    });

    searchByNameButton.addEventListener('click', async () => {
        const query = searchInput.value.trim();
        if (query) {
            await searchByName(query);
        }
    });

    searchByIdButton.addEventListener('click', async () => {
        const query = searchInput.value.trim();
        if (query && !isNaN(query)) {
            await searchById(query);
        } else if (query) {
            alert("Please enter a valid ID (number).");
        }
    });

    findDuplicatesButton.addEventListener('click', async () => {
        await findDuplicates();
    });

    function showLoader() {
        loader.style.display = 'block';
        resultsList.style.display = 'none';
        noResults.style.display = 'none';
    }

    function hideLoader() {
        loader.style.display = 'none';
        resultsList.style.display = 'block';
    }

    function showNoResults() {
        noResults.style.display = 'block';
    }

    function clearResults() {
        resultsList.innerHTML = '';
        productDetailsEl.innerHTML = '';
        executionTimeEl.textContent = '';
        noResults.style.display = 'none';
    }

    async function searchById(id) {
        showLoader();
        try {
            const response = await fetch(`/search/id?id=${id}`);
            const data = await response.json();
            hideLoader();
            clearResults();
            executionTimeEl.textContent = `${data.execution_time.toFixed(6)} seconds`;
            if (data.product) {
                const li = document.createElement('li');
                li.textContent = `ID: ${data.product.id}, Name: ${data.product.name}`;
                li.addEventListener('click', () => {
                    displayProductDetails(data.product);
                    highlightListItem(li);
                });
                resultsList.appendChild(li);
                displayProductDetails(data.product);
                highlightListItem(li);
            } else {
                showNoResults();
            }
        } catch (error) {
            hideLoader();
            showNoResults();
        }
    }

    async function searchByName(name) {
        showLoader();
        try {
            const response = await fetch(`/search/name?q=${name}`);
            const data = await response.json();
            hideLoader();
            clearResults();
            executionTimeEl.textContent = `${data.execution_time.toFixed(6)} seconds`;
            if (data.products && data.products.length > 0) {
                data.products.forEach(product => {
                    const li = document.createElement('li');
                    li.textContent = `ID: ${product.id}, Name: ${product.name}`;
                    li.addEventListener('click', () => {
                        displayProductDetails(product);
                        highlightListItem(li);
                    });
                    resultsList.appendChild(li);
                });
            } else {
                showNoResults();
            }
        } catch (error) {
            hideLoader();
            showNoResults();
        }
    }

    async function findDuplicates() {
        showLoader();
        try {
            const response = await fetch('/search/duplicates');
            const data = await response.json();
            hideLoader();
            clearResults();
            executionTimeEl.textContent = `${data.execution_time.toFixed(6)} seconds`;
            if (data.duplicates && data.duplicates.length > 0) {
                productDetailsEl.innerHTML = `<strong>Duplicate Treasures Found:</strong><br>${data.duplicates.join('<br>')}`;
            } else {
                productDetailsEl.innerHTML = 'No duplicate treasures found in this kingdom.';
            }
        } catch (error) {
            hideLoader();
            productDetailsEl.innerHTML = 'Error finding duplicate treasures.';
        }
    }

    function displayProductDetails(product) {
        productDetailsEl.innerHTML = `
            <strong>ID:</strong> ${product.id}<br>
            <strong>Name:</strong> ${product.name}<br>
            <strong>Category:</strong> ${product.category}<br>
            <strong>Price:</strong> ${product.price}
        `;
    }

    function highlightListItem(selectedItem) {
        const listItems = resultsList.querySelectorAll('li');
        listItems.forEach(item => {
            item.classList.remove('selected');
        });
        selectedItem.classList.add('selected');
    }
});