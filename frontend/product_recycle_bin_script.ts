import {FULL_APP_URL} from './variables.js'

interface Product{
    name: string,
    flavor: string,
    brandId: number,
    typeId: number,
    measurement: 'units' | 'grams' | 'package'
}

const bodyTable = document.getElementById('body-table')
const mainContainer = document.getElementById('main-container')
const backToListButton = document.getElementById('back-to-list-button')


backToListButton?.addEventListener('click',()=>{
    window.location.href = '/product_list.html'
})

function recoverProduct(productId: number){

}

function recoverProductsExceptOne(productId:number){

}

async function getProducts(): Promise<Product[] | undefined>{
    let response
    let products: Product[]

    response = await fetch(`${FULL_APP_URL}/NewProductServlet?standing=false`)

    if (response) {
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`)
        }
        products = await response.json()

        return products
    }
}


async function insertProducts(){

}

insertProducts()

