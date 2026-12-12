import {FULL_APP_URL} from './variables.js' // Corregir este archivo

interface ProductType{
    id: number,
    name: string
}

const bodyTable = document.getElementById('body-table')
const mainContainer = document.getElementById('main-container')
const filterButton = document.getElementById('button-addon1')
const backToListButton = document.getElementById('back-to-list-button')

backToListButton?.addEventListener('click',()=>{
    window.location.href = '/product_type_list.html'
})



async function editProductType(typeId:number, typeName: string){

    await fetch(`${FULL_APP_URL}/NewTypeServlet?brand-id=${typeId}&new-name=${typeName}`,
        {
            method: 'PUT'
        }
    )

    document.getElementById('edit-type-form')?.remove()

}


function recoverProductType(typeId: number, typeName: string){

    const recoverTypeContainer = document.createElement('div')
    // const recoverBrandForm = document.createElement('form')
    recoverTypeContainer.setAttribute('class','recover-type-options')
    // recoverBrandForm.setAttribute('id','edit-brand-form')
    mainContainer?.appendChild(recoverTypeContainer)

    let div = document.createElement('div')
    div.setAttribute('class','mb-3')
    recoverTypeContainer.appendChild(div)

    const newNameLabel = document.createElement('label')
    newNameLabel.setAttribute('class','form-label')
    newNameLabel.textContent = `Do you want to recover the product type ${typeName}?`
    div.appendChild(newNameLabel)

    const buttonContainer = document.createElement('div')
    buttonContainer.setAttribute('class','button-container')
    recoverTypeContainer.appendChild(buttonContainer)

    const recoverTypeButton = document.createElement('button')
    recoverTypeButton.setAttribute('class','btn btn-success')
    recoverTypeButton.setAttribute('type','submit')
    recoverTypeButton.textContent = 'Recover'
    buttonContainer.appendChild(recoverTypeButton)
    recoverTypeButton.addEventListener('click',async()=>{
        await fetch(`${FULL_APP_URL}/NewTypeServlet?recover-type=true&product-type-id=${typeId}`,
            {
                method: "PUT"
            }
        )
        recoverTypeContainer.remove()
        insertProductTypes()
    })

    const cancelButton = document.createElement('button')
    cancelButton.setAttribute('class','btn btn-secondary')
    cancelButton.textContent = 'Cancel'
    buttonContainer.appendChild(cancelButton)
    cancelButton.addEventListener('click', async()=>{
        
        recoverTypeContainer.remove()

        await insertProductTypes()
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

async function getProductTypes(): Promise<ProductType[] | undefined>{
    
    let response
    let productTypes: ProductType[]

    response = await fetch(`${FULL_APP_URL}/ShowProductTypesServlet?standing=false`)
    
    if(response){
        if(!response.ok){
            throw new Error(`HTTP error: ${response.status}`)
        }
        productTypes = await response.json()

        return productTypes
    }   
}

async function insertProductTypes(){
    bodyTable?.querySelector('tr')?.remove()

    const productTypes = await getProductTypes()
    
    let row: HTMLTableRowElement 
    let headerCell: HTMLTableCellElement
    let dataCell: HTMLTableCellElement
    let tableButton: HTMLButtonElement

    if(!productTypes){
        return
    }

    for(let type of productTypes){
        row = document.createElement('tr')
        row.setAttribute('class','body-row')
        headerCell = document.createElement('th')
        headerCell.setAttribute('scope','row')
        headerCell.setAttribute('class','brand-id')
        headerCell.textContent = `${type.id}`
        row.appendChild(headerCell)

        dataCell = document.createElement('td')
        dataCell.setAttribute('class','product-type-name')
        dataCell.textContent = type.name
        row.appendChild(dataCell)

        dataCell = document.createElement('td')
        dataCell.setAttribute('class','button-cell')
        tableButton = document.createElement('button')
        tableButton.setAttribute('class','table-button edit-button')
        tableButton.setAttribute('title','Edit')
        dataCell.appendChild(tableButton)
        tableButton.addEventListener('click', ()=>{
            removeTypesExceptOne(type.id)
            recoverProductType(type.id,type.name)
        })
        tableButton = document.createElement('button')
        tableButton.setAttribute('class','table-button delete-button')
        tableButton.setAttribute('title','Delete')
        dataCell.appendChild(tableButton)
        tableButton.addEventListener('click',()=>{
            
            removeTypesExceptOne(type.id)
            
            const container = document.createElement('div')
            container.setAttribute('class','container delete-type-options')
            mainContainer?.appendChild(container)

            const h6 = document.createElement('h6')
            container.appendChild(h6)
            h6.textContent = `Do you want to send ${type.name} to the recycle bin?` 

            const buttonContainer = document.createElement('div')
            buttonContainer.setAttribute('class','button-container')
            container.appendChild(buttonContainer)

            
            const yesButton = document.createElement('button')
            yesButton.setAttribute('class','btn btn-success')
            buttonContainer.appendChild(yesButton)
            yesButton.textContent = 'Yes'
            yesButton.addEventListener('click',async()=>{
                await fetch(`${FULL_APP_URL}/NewTypeServlet?product-type-id=${type.id}&definitive=1`,
                    {
                        method: 'DELETE'
                    }
                )

                container.remove()

                insertProductTypes()
            })

            const cancelButton = document.createElement('button')
            cancelButton.setAttribute('class','btn btn-secondary')
            buttonContainer.appendChild(cancelButton)
            cancelButton.textContent = 'Cancel'
            cancelButton.addEventListener('click',()=>{
                bodyTable?.querySelector('tr')
                container.remove()
                insertProductTypes()
            })
        })
        row.appendChild(dataCell)

        bodyTable?.appendChild(row)

    }


}

/*
filterButton?.addEventListener('click',()=>{
    const filterInput = document.getElementById('filter-input') as HTMLInputElement

    const oldRows = bodyTable?.querySelectorAll('tr')

    if(oldRows){
        for(let oldRow of oldRows){
            oldRow.remove()

        }
    }

    insertProductTypes()
    
})*/

insertProductTypes()
