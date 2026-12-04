import { FULL_APP_URL } from './variables.js';
const bodyTable = document.getElementById('body-table');
async function getBrands() {
    const response = await fetch(`${FULL_APP_URL}/ShowBrandsServlet`);
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }
    const brands = await response.json();
    return brands;
}
async function insertBrands() {
    const brands = await getBrands();
    let row;
    let headerCell;
    let dataCell;
    let tableButton;
    for (let brand of brands) {
        row = document.createElement('tr');
        row.setAttribute('class', 'body-row');
        headerCell = document.createElement('th');
        headerCell.setAttribute('scope', 'row');
        headerCell.setAttribute('class', 'brand-id');
        headerCell.textContent = `${brand.id}`;
        row.appendChild(headerCell);
        dataCell = document.createElement('td');
        dataCell.setAttribute('class', 'brand-name');
        dataCell.textContent = brand.name;
        row.appendChild(dataCell);
        dataCell = document.createElement('td');
        tableButton = document.createElement('button');
        tableButton.setAttribute('class', 'table-button edit-button');
        tableButton.setAttribute('title', 'Edit');
        dataCell.appendChild(tableButton);
        tableButton = document.createElement('button');
        tableButton.setAttribute('class', 'table-button delete-button');
        tableButton.setAttribute('title', 'Delete');
        dataCell.appendChild(tableButton);
        row.appendChild(dataCell);
        bodyTable?.appendChild(row);
    }
}
function removeBrandsExceptOne(brandId) {
    const allRows = bodyTable?.querySelectorAll('tr');
    let brandIdCell;
    console.log(allRows);
    if (allRows != undefined) {
        for (let row of allRows) {
            brandIdCell = row.querySelector('th');
            if (brandIdCell.textContent === `${brandId}`) {
                continue;
            }
            console.log(row);
            row.remove();
        }
    }
}
insertBrands();
