import {FULL_APP_URL} from './variables.js'

interface Product{
    id: number
    name: string
    flavor: string
    brand: string
    type: string
    measurement: 'units' | 'grams' | 'cubic centimeters'
    packaging: string
    packageSize: number
}

interface Brand{
    id: number,
    name: string
}

interface ProductType{
    id: number,
    name: string
}

const tableBody = document.getElementById('table-body')
const inputGroup = document.getElementById('input-group') 
const filterButton = document.getElementById('filter-button')

async function getBrands(filterCharacters: string | undefined): Promise<Brand[] | undefined>{
    
    let response
    let brands: Brand[]

    if(!filterCharacters){
        response = await fetch(`${FULL_APP_URL}/ShowBrandsServlet?standing=true`)
    }

    if(filterCharacters){
        response = await fetch(`${FULL_APP_URL}/ShowBrandsServlet?standing=true&name-fragment=${filterCharacters}`)
    }
    

    if(response){
        if(!response.ok){
            throw new Error(`HTTP error: ${response.status}`)
        }
        brands = await response.json()

        return brands
    }   
}

async function getProductTypes(filterCharacters: string | undefined): Promise<ProductType[] | undefined>{
    
    let response
    let productTypes: ProductType[]

    if(!filterCharacters){
        response = await fetch(`${FULL_APP_URL}/ShowProductTypesServlet?standing=true`)
    }

    if(filterCharacters){
        response = await fetch(`${FULL_APP_URL}/ShowProductTypesServlet?standing=true&name-fragment=${filterCharacters}`)
    }
    

    if(response){
        if(!response.ok){
            throw new Error(`HTTP error: ${response.status}`)
        }
        productTypes = await response.json()

        return productTypes
    }   
}

function insertEditProductForm(productId: number){
    const mainContainer = document.getElementById('main-container')

    const form = document.createElement('form')
    form.setAttribute('class','new-product-form')
    mainContainer?.appendChild(form)

    let inputContainer = document.createElement('div')
    inputContainer.setAttribute('class','mb-3')
    form.appendChild(inputContainer)

    let label = document.createElement('label')
    label.setAttribute('class','form-label')
    label.textContent = 'Field'

    const fieldSelect = document.createElement('select')
    fieldSelect.setAttribute('class','form-select')
    fieldSelect.setAttribute('aria-label','Default select example')
    fieldSelect.setAttribute('name','field')
    inputContainer.appendChild(fieldSelect)
    
    let option = document.createElement('option')
    option.setAttribute('selected','true')
    option.setAttribute('value','product_name')
    option.textContent = 'Name'
    fieldSelect.appendChild(option)
    option = document.createElement('option')
    option.setAttribute('value','flavour')
    option.textContent = 'Flavor'
    fieldSelect.appendChild(option)
    option = document.createElement('option')
    option.setAttribute('value','brand_id')
    option.textContent = 'Brand'
    fieldSelect.appendChild(option)
    option = document.createElement('option')
    option.setAttribute('value','product_type_id')
    option.textContent = 'Type'
    fieldSelect.appendChild(option)
    option = document.createElement('option')
    option.setAttribute('value','measurement')
    option.textContent = 'Measurement'
    fieldSelect.appendChild(option)

    let formText = document.createElement('div')
    formText.setAttribute('class','form-text')
    inputContainer.appendChild(formText)
    formText.textContent = 'Select the field that you want to edit'

    const fieldInputContainer = document.createElement('div')
    fieldInputContainer.setAttribute('class','mb-3')
    form.appendChild(fieldInputContainer)

    let fieldInput = document.createElement('input')
    fieldInput.setAttribute('class','form-control field-input')
    fieldInput.setAttribute('name','newValue')
    fieldInputContainer.appendChild(fieldInput)

    let fieldFormText = document.createElement('div')
    fieldFormText.setAttribute('class','form-text field-form-text')
    fieldFormText.textContent = `Set the new name for the selected product`
    fieldInputContainer.appendChild(fieldFormText)

    const selectedRowDataCells = tableBody?.querySelector('tr')?.querySelectorAll('td')
    let dataCell2: HTMLTableCellElement
    let dataCell3: HTMLTableCellElement
    let dataCell4: HTMLTableCellElement
    let dataCell5: HTMLTableCellElement
    let dataCell6: HTMLTableCellElement
    let lastDataCellSelected: HTMLTableCellElement
    if(selectedRowDataCells){
        let dataCellCounter = 2
        for(let dataCell of selectedRowDataCells){
            if(dataCellCounter===2){
                dataCell2 = dataCell
                dataCell2.setAttribute('class','table-active')
                lastDataCellSelected = dataCell2
            }else if(dataCellCounter===3){
                dataCell3 = dataCell
            }else if(dataCellCounter===4){
                dataCell4 = dataCell
            }else if(dataCellCounter===5){
                dataCell5 = dataCell
            }else if(dataCellCounter===6){
                dataCell6 = dataCell
            }
            dataCellCounter++
        }
        
        
    }
    
    fieldSelect.addEventListener('change',async()=>{
        let valueSelect: HTMLSelectElement
        let valueOption: HTMLOptionElement 
        let field = fieldSelect.value
        let childToBeReplaced = fieldInputContainer.querySelector('.field-input') as Node
        
        switch(field){
            case 'product_name': fieldInput = document.createElement('input')
            fieldInput.setAttribute('class','form-control field-input')
            fieldInput.setAttribute('name','newValue')
            fieldFormText.textContent = 'Set the new name for the selected product'
            fieldInputContainer.replaceChild(fieldInput, childToBeReplaced)
            dataCell2.setAttribute('class','table-active')
            lastDataCellSelected.removeAttribute('class')
            lastDataCellSelected = dataCell2
            ;break

            case 'flavour': fieldInput = document.createElement('input')
            fieldInput.setAttribute('class','form-control field-input')
            fieldFormText.textContent = 'Set the new flavor for the selected product'
            fieldInput.setAttribute('name','newValue') 
            fieldInputContainer.replaceChild(fieldInput, childToBeReplaced) 
            dataCell3.setAttribute('class','table-active')
            lastDataCellSelected.removeAttribute('class')
            lastDataCellSelected = dataCell3
            ;break

            case 'brand_id': valueSelect = document.createElement('select')
            valueSelect.setAttribute('class','form-select field-input')
            valueSelect.setAttribute('name','newValue')
            const brands = await getBrands(undefined)
            if(brands){
                for(let brand of brands){
                    valueOption = document.createElement('option')
                    valueOption.setAttribute('value',`${brand.id}`)
                    valueOption.textContent = brand.name
                    valueSelect.appendChild(valueOption)
                }
            }
            fieldFormText.textContent = 'Set the new brand for the selected product'
            fieldInputContainer.replaceChild(valueSelect,childToBeReplaced)
            dataCell4.setAttribute('class','table-active')
            lastDataCellSelected.removeAttribute('class')
            lastDataCellSelected = dataCell4
            ;break

            case 'product_type_id': valueSelect = document.createElement('select')
            valueSelect.setAttribute('class','form-select field-input')
            valueSelect.setAttribute('name','newValue')
            const types = await getProductTypes(undefined)
            if(types){
                for(let type of types){
                    valueOption = document.createElement('option')
                    valueOption.setAttribute('value',`${type.id}`)
                    valueOption.textContent = type.name
                    valueSelect.appendChild(valueOption)
                }
            }
            fieldFormText.textContent = 'Set the new type for the selected product'
            fieldInputContainer.replaceChild(valueSelect,childToBeReplaced)
            dataCell5.setAttribute('class','table-active')
            lastDataCellSelected.removeAttribute('class')
            lastDataCellSelected = dataCell5
            ;break

            case 'measurement':
            valueSelect = document.createElement('select')
            valueSelect.setAttribute('class','form-select field-input')
            valueSelect.setAttribute('name','newValue')
            valueOption = document.createElement('option')
            valueOption.setAttribute('value','units')
            valueOption.textContent = 'Units'
            valueSelect.appendChild(valueOption)

            valueOption = document.createElement('option')
            valueOption.setAttribute('value','packages')
            valueOption.textContent = 'Packages'
            valueSelect.appendChild(valueOption)

            valueOption = document.createElement('option')
            valueOption.setAttribute('value','grams')
            valueOption.textContent = 'Grams'
            valueSelect.appendChild(valueOption)

            fieldFormText.textContent = 'Set the new measurement for the selected product'
            fieldInputContainer.replaceChild(valueSelect,childToBeReplaced)
            dataCell6.setAttribute('class','table-active')
            lastDataCellSelected.removeAttribute('class')
            lastDataCellSelected = dataCell6
            ;break    
        }
        
    })

    const buttonContainer = document.createElement('div')
    buttonContainer.setAttribute('class','container')
    let formButton = document.createElement('button')
    formButton.setAttribute('class','btn btn-success')
    formButton.textContent = 'Accept'
    buttonContainer.appendChild(formButton)
    formButton = document.createElement('button')
    formButton.setAttribute('class','btn btn-secondary cancel-form-button')
    formButton.textContent = 'Cancel'
    formButton.addEventListener('click',()=>{
        form.remove()
        insertProducts(undefined,undefined)
    })
    buttonContainer.appendChild(formButton)
    form.appendChild(buttonContainer)

    form.addEventListener('submit',async(event)=>{
        event.preventDefault()
        
        const formData = new FormData(form)
        
        const productEditionInfo = Object.fromEntries(formData.entries())

        console.log(productEditionInfo)
        
        await fetch(`${FULL_APP_URL}/NewProductServlet?product-id=${productId}&new-value=${productEditionInfo.newValue}&field=${productEditionInfo.field}`,
            {
                method: "PUT"
            }
        )

        form.remove()
        insertProducts(undefined,undefined)
    })
}

function removeProductsExceptOne(productId: number){
    let tableRows = tableBody?.querySelectorAll('tr')

    if (tableRows) {
        for (let row of tableRows) {
            if(row.querySelector('th')?.textContent == `${productId}`){
                continue
            }
            row.remove()
        }
    }

}

async function getProducts(criteria: string | undefined, fragment: string | undefined): Promise<Product[] | undefined>{
    let products: Product[]
    let response

    response = await fetch(`${FULL_APP_URL}/NewProductServlet?standing=true`)

    if(!fragment){
        response = await fetch(`${FULL_APP_URL}/NewProductServlet?standing=true`)
    }else if(fragment.length === 0){
        response = await fetch(`${FULL_APP_URL}/NewProductServlet?standing=true`)
    }else{
        response = await fetch(`${FULL_APP_URL}/NewProductServlet?standing=true&criteria=${criteria}&fragment=${fragment}`)
    }

    if(response){
        products = await response.json()
        console.log(products)
        return products
    }
}

function insertRemoveProductForm(productId: number){
    
    const mainContainer = document.getElementById('main-container')
    const container = document.createElement('div')
    container.setAttribute('class','remove-product-container')
    mainContainer?.appendChild(container)

    const h6 = document.createElement('h6')
    h6.textContent = 'Do you want to send the selected product to the recycle bin?'
    container.appendChild(h6)

    let button = document.createElement('button')
    button.setAttribute('class','btn btn-success')
    button.textContent = 'Yes'
    button.addEventListener('click',async()=>{
        await fetch(`${FULL_APP_URL}/NewProductServlet?product-id=${productId}&definitive=0`,
            {
                method: 'DELETE'
            }
        )
        container.remove()
        insertProducts(undefined,undefined)
    })
    container.appendChild(button)
    button = document.createElement('button')
    button.setAttribute('class','btn btn-secondary cancel-form-button')
    button.textContent = 'No'
    button.addEventListener('click',()=>{
        container.remove()
        insertProducts(undefined, undefined)
    })
    container.appendChild(button)
    
    tableBody?.querySelector('tr')?.querySelector('.button-cell')?.remove()

}

async function insertProducts(criteria:string | undefined, fragment:string | undefined){
    let tableRows = tableBody?.querySelectorAll('tr')
    filterButton?.removeAttribute('disabled')

    if (tableRows) {
        for (let row of tableRows) {
            row.remove()
        }
    }

    const products = await getProducts(criteria,fragment)
    let row: HTMLTableRowElement
    let th: HTMLTableCellElement
    let dataCell: HTMLTableCellElement
    let tableButton: HTMLButtonElement

    if (products) {
        for (let product of products) {
            row = document.createElement('tr')
            th = document.createElement('th')
            th.textContent = `${product.id}`
            row.appendChild(th)

            dataCell = document.createElement('td')
            dataCell.textContent = `${product.name}`
            row.appendChild(dataCell)
      
            dataCell = document.createElement('td')
            dataCell.textContent = `${product.flavor}`
            row.appendChild(dataCell)
            
            dataCell = document.createElement('td')
            dataCell.textContent = `${product.brand}`
            row.appendChild(dataCell)
            
            dataCell = document.createElement('td')
            dataCell.textContent = `${product.type}`
            row.appendChild(dataCell)
            
            dataCell = document.createElement('td')
            dataCell.textContent = `${product.measurement}`
            row.appendChild(dataCell)

            dataCell = document.createElement('td')
            dataCell.textContent = `${product.packaging}`
            row.appendChild(dataCell)

            dataCell = document.createElement('td')
            dataCell.textContent = `${product.packageSize}`
            row.appendChild(dataCell)

            dataCell = document.createElement('td')
            dataCell.setAttribute('class','button-cell')
            tableButton = document.createElement('button')
            tableButton.setAttribute('class','table-button edit-button')
            dataCell.appendChild(tableButton)
            tableButton.addEventListener('click',()=>{
                removeProductsExceptOne(product.id)
                
                insertEditProductForm(product.id) 

                tableBody?.querySelector('tr')?.querySelector('.button-cell')?.remove()
                filterButton?.setAttribute('disabled','true')
            })
            tableButton = document.createElement('button')
            tableButton.setAttribute('class','table-button delete-button')
            dataCell.appendChild(tableButton)
            tableButton.addEventListener('click',()=>{
                // completar este evento
                removeProductsExceptOne(product.id)
                insertRemoveProductForm(product.id)
            })
            row.appendChild(dataCell)
             
            tableBody?.appendChild(row)            
        }
    }
}

filterButton?.addEventListener('click',()=>{
    const criteria = inputGroup?.querySelector('select')?.value
    const characterFragment = inputGroup?.querySelector('input')?.value

    insertProducts(criteria, characterFragment)
    
})

insertProducts(undefined,undefined)
