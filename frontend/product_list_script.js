import { FULL_APP_URL } from './variables.js';
const tableBody = document.getElementById('table-body');
async function getProducts() {
    let products;
    let response;
    response = await fetch(`${FULL_APP_URL}/NewProductServlet?standing=true`);
    if (response) {
        products = await response.json();
        return products;
    }
}
async function insertProducts() {
    let tableRows = tableBody?.querySelectorAll('tr');
    if (tableRows) {
        for (let row of tableRows) {
            row.remove();
        }
    }
    const products = await getProducts();
    let row;
    let th;
    let dataCell;
    let tableButton;
    if (products) {
        for (let product of products) {
            row = document.createElement('tr');
            th = document.createElement('th');
            th.textContent = `${product.id}`;
            row.appendChild(th);
            dataCell = document.createElement('td');
            dataCell.textContent = `${product.name}`;
            row.appendChild(dataCell);
            dataCell = document.createElement('td');
            dataCell.textContent = `${product.flavor}`;
            row.appendChild(dataCell);
            dataCell = document.createElement('td');
            dataCell.textContent = `${product.brand}`;
            row.appendChild(dataCell);
            dataCell = document.createElement('td');
            dataCell.textContent = `${product.type}`;
            row.appendChild(dataCell);
            dataCell = document.createElement('td');
            dataCell.textContent = `${product.measurement}`;
            row.appendChild(dataCell);
            dataCell = document.createElement('td');
            tableButton = document.createElement('button');
            tableButton.setAttribute('class', 'table-button edit-button');
            dataCell.appendChild(tableButton);
            tableButton = document.createElement('button');
            tableButton.setAttribute('class', 'table-button delete-button');
            dataCell.appendChild(tableButton);
            row.appendChild(dataCell);
            tableBody?.appendChild(row);
        }
    }
}
insertProducts();
