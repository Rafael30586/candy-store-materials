import {FULL_APP_URL} from './variables.js' /*Corregir este archivo */

interface ProductType{
    id: number,
    name: string
}

const bodyTable = document.getElementById('body-table')
const mainContainer = document.getElementById('main-container')
const filterButton = document.getElementById('button-addon1')
const addTypeButton = document.getElementById('add-type-button')
const recycleBinButton = document.getElementById('recycle-bin-button')

addTypeButton?.addEventListener('click',()=>{
    window.location.href = '/product_type_form.html'
})

recycleBinButton?.addEventListener('click',()=>{
    window.location.href = '/product_type_recycle_bin.html'
})

async function editProductType(typeId:number, typeName: string){

    await fetch(`${FULL_APP_URL}/NewTypeServlet?product-type-id=${typeId}&new-name=${typeName}`,
        {
            method: 'PUT'
        }
    )

    document.getElementById('edit-type-form')?.remove()

}


function insertEditTypeForm(typeId: number, typeName: string){

    const editTypeForm = document.createElement('form')
    editTypeForm.setAttribute('class','new-type-form')
    editTypeForm.setAttribute('id','edit-type-form')
    mainContainer?.appendChild(editTypeForm)

    let div = document.createElement('div')
    div.setAttribute('class','mb-3')
    editTypeForm.appendChild(div)

    const newNameLabel = document.createElement('label')
    newNameLabel.setAttribute('class','form-label')
    newNameLabel.textContent = 'New type name'
    div.appendChild(newNameLabel)

    const newNameInput = document.createElement('input')
    newNameInput.setAttribute('class','form-control new-name-input')
    newNameInput.setAttribute('name','newname')
    newNameInput.value = typeName
    div.appendChild(newNameInput)

    const formTextDiv = document.createElement('div')
    formTextDiv.setAttribute('class','form-text')
    formTextDiv.textContent = 'Choose the new name for the type'
    div.appendChild(formTextDiv)

    const buttonContainer = document.createElement('div')
    buttonContainer.setAttribute('class','button-container')
    editTypeForm.appendChild(buttonContainer)

    const submitButton = document.createElement('button')
    submitButton.setAttribute('class','btn btn-success')
    submitButton.setAttribute('type','submit')
    submitButton.textContent = 'Edit'
    buttonContainer.appendChild(submitButton)

    const cancelButton = document.createElement('button')
    cancelButton.setAttribute('class','btn btn-secondary')
    cancelButton.textContent = 'Cancel'
    buttonContainer.appendChild(cancelButton)
    cancelButton.addEventListener('click', async()=>{
        // Revisar este evento
        editTypeForm.remove()

        await insertProductTypes(undefined)
    })

    editTypeForm.addEventListener('submit',async (e)=>{
        e.preventDefault()

        const formData = new FormData(editTypeForm)

        const newTypeName = Object.fromEntries(formData.entries())

        console.log(newTypeName)

        await editProductType(typeId,`${newTypeName.newname}`)

        await insertProductTypes(undefined)
    })

}



 
function removeTypesExceptOne(typeId: number){
    const allRows = bodyTable?.querySelectorAll('tr')
    let typeIdCell: HTMLTableCellElement
    let buttonCell: HTMLTableCellElement
    let buttons: NodeListOf<HTMLButtonElement>
     
    if(allRows != undefined){
        for(let row of allRows){
            typeIdCell = row.querySelector('th') as HTMLTableCellElement
            if(typeIdCell.textContent === `${typeId}`){ // Desabilitar botones para editar y borrar
                buttonCell = row.querySelector('.button-cell') as HTMLTableCellElement
                
                buttons = buttonCell.querySelectorAll('button')
                for(let button of buttons){
                    button.remove()

                }
        
                continue
            }
            
            row.remove()
        }
    }
}

async function getProductTypes(filterCharacters: string | undefined): Promise<ProductType[] | undefined>{
    
    let response
    let productTypes: ProductType[]

    if(!filterCharacters){
        response = await fetch(`${FULL_APP_URL}/ShowProductTypesServlet?standing=true`)
    }

    if(filterCharacters){
        response = await fetch(`${FULL_APP_URL}/ShowBrandsServlet?standing=true&name-fragment=${filterCharacters}`)
    }
    

    if(response){
        if(!response.ok){
            throw new Error(`HTTP error: ${response.status}`)
        }
        productTypes = await response.json()

        return productTypes
    }   
}

async function insertProductTypes(filterCharacters: string | undefined){
    bodyTable?.querySelector('tr')?.remove()

    const productTypes = await getProductTypes(filterCharacters)
    
    let row: HTMLTableRowElement 
    let headerCell: HTMLTableCellElement
    let dataCell: HTMLTableCellElement
    let tableButton: HTMLButtonElement

    if(!productTypes){
        return
    }

    for(let productType of productTypes){
        row = document.createElement('tr')
        row.setAttribute('class','body-row')
        headerCell = document.createElement('th')
        headerCell.setAttribute('scope','row')
        headerCell.setAttribute('class','product-type-id')
        headerCell.textContent = `${productType.id}`
        row.appendChild(headerCell)

        dataCell = document.createElement('td')
        dataCell.setAttribute('class','product-type-name')
        dataCell.textContent = productType.name
        row.appendChild(dataCell)

        dataCell = document.createElement('td')
        dataCell.setAttribute('class','button-cell')
        tableButton = document.createElement('button')
        tableButton.setAttribute('class','table-button edit-button')
        tableButton.setAttribute('title','Edit')
        dataCell.appendChild(tableButton)
        tableButton.addEventListener('click', ()=>{
            removeTypesExceptOne(productType.id)
            insertEditTypeForm(productType.id,productType.name)
        })
        tableButton = document.createElement('button')
        tableButton.setAttribute('class','table-button delete-button')
        tableButton.setAttribute('title','Delete')
        dataCell.appendChild(tableButton)
        tableButton.addEventListener('click',()=>{
            // Revisar este evento
            removeTypesExceptOne(productType.id)
            
            const container = document.createElement('div')
            container.setAttribute('class','container delete-type-options')
            mainContainer?.appendChild(container)

            const h6 = document.createElement('h6')
            container.appendChild(h6)
            h6.textContent = `Do you want to send ${productType.name} to the recycle bin?` 

            const buttonContainer = document.createElement('div')
            buttonContainer.setAttribute('class','button-container')
            container.appendChild(buttonContainer)

            
            const yesButton = document.createElement('button')
            yesButton.setAttribute('class','btn btn-success')
            buttonContainer.appendChild(yesButton)
            yesButton.textContent = 'Yes'
            yesButton.addEventListener('click',async()=>{
                // PArece haber un error con este fetch
                await fetch(`${FULL_APP_URL}/NewTypeServlet?type-id=${productType.id}&definitive=0`,
                    {
                        method: 'DELETE'
                    }
                )

                container.remove()

                insertProductTypes(undefined)
            })

            const cancelButton = document.createElement('button')
            cancelButton.setAttribute('class','btn btn-secondary')
            buttonContainer.appendChild(cancelButton)
            cancelButton.textContent = 'Cancel'
            cancelButton.addEventListener('click',()=>{
                bodyTable?.querySelector('tr')
                container.remove()
                insertProductTypes(undefined)
            })
        })
        row.appendChild(dataCell)

        bodyTable?.appendChild(row)

    }


}

filterButton?.addEventListener('click',()=>{
    const filterInput = document.getElementById('filter-input') as HTMLInputElement

    const oldRows = bodyTable?.querySelectorAll('tr')

    if(oldRows){
        for(let oldRow of oldRows){
            oldRow.remove()

        }
    }

    insertProductTypes(filterInput.value)
    
})

insertProductTypes(undefined)
