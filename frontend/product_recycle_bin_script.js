import { FULL_APP_URL } from './variables.js';
const bodyTable = document.getElementById('body-table');
const mainContainer = document.getElementById('main-container');
const backToListButton = document.getElementById('back-to-list-button');
backToListButton?.addEventListener('click', () => {
    window.location.href = '/product_list.html';
});
function recoverProduct(productId) {
}
function recoverProductsExceptOne(productId) {
}
async function getProducts() {
    let response;
    let products;
    response = await fetch(`${FULL_APP_URL}/NewProductServlet?standing=false`);
    if (response) {
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        products = await response.json();
        // console.log(products)
        return products;
    }
}
async function insertProducts() {
    bodyTable?.querySelector('tr')?.remove();
    const products = await getProducts();
    let row;
    let headerCell;
    let dataCell;
    let tableButton;
    if (!products) {
        return;
    }
    for (let product of products) {
        row = document.createElement('tr');
        row.setAttribute('class', 'body-row');
        headerCell = document.createElement('th');
        headerCell.setAttribute('scope', 'row');
        headerCell.setAttribute('class', 'product-id');
        headerCell.textContent = `${product.id}`;
        row.appendChild(headerCell);
        dataCell = document.createElement('td');
        dataCell.setAttribute('class', 'product-data');
        dataCell.textContent = product.name;
        row.appendChild(dataCell);
        dataCell = document.createElement('td');
        dataCell.setAttribute('class', 'product-data');
        dataCell.textContent = product.flavor;
        row.appendChild(dataCell);
        dataCell = document.createElement('td');
        dataCell.setAttribute('class', 'product-data');
        dataCell.textContent = product.brand;
        row.appendChild(dataCell);
        dataCell = document.createElement('td');
        dataCell.setAttribute('class', 'product-data');
        dataCell.textContent = product.type;
        row.appendChild(dataCell);
        dataCell = document.createElement('td');
        dataCell.setAttribute('class', 'product-data');
        dataCell.textContent = product.measurement;
        row.appendChild(dataCell);
        dataCell = document.createElement('td');
        dataCell.setAttribute('class', 'product-data');
        dataCell.textContent = product.packaging;
        row.appendChild(dataCell);
        dataCell = document.createElement('td');
        dataCell.setAttribute('class', 'product-data');
        dataCell.textContent = `${product.packageSize}`;
        row.appendChild(dataCell);
        dataCell = document.createElement('td');
        dataCell.setAttribute('class', 'button-cell');
        tableButton = document.createElement('button');
        tableButton.setAttribute('class', 'table-button edit-button');
        tableButton.setAttribute('title', 'Edit');
        dataCell.appendChild(tableButton);
        tableButton.addEventListener('click', () => {
        });
        tableButton = document.createElement('button');
        tableButton.setAttribute('class', 'table-button delete-button');
        tableButton.setAttribute('title', 'Delete');
        dataCell.appendChild(tableButton);
        tableButton.addEventListener('click', () => {
        });
        row.appendChild(dataCell);
        bodyTable?.appendChild(row);
    }
}
insertProducts();
