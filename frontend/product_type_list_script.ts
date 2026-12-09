import {FULL_APP_URL} from './variables.js' /*Corregir este archivo */

interface Brand{
    id: number,
    name: string
}

const bodyTable = document.getElementById('body-table')
const mainContainer = document.getElementById('main-container')
const filterButton = document.getElementById('button-addon1')
const addBrandButton = document.getElementById('add-brand-button')
const recycleBinButton = document.getElementById('recycle-bin-button')

addBrandButton?.addEventListener('click',()=>{
    window.location.href = '/brand_form.html'
})

recycleBinButton?.addEventListener('click',()=>{
    window.location.href = '/brand_recycle_bin.html'
})

async function editBrand(brandId:number, brandName: string){

    await fetch(`${FULL_APP_URL}/NewBrandServlet?brand-id=${brandId}&new-name=${brandName}`,
        {
            method: 'PUT'
        }
    )

    document.getElementById('edit-brand-form')?.remove()

}


function insertEditBrandForm(brandId: number, brandName: string){

    const editBrandForm = document.createElement('form')
    editBrandForm.setAttribute('class','new-brand-form')
    editBrandForm.setAttribute('id','edit-brand-form')
    mainContainer?.appendChild(editBrandForm)

    let div = document.createElement('div')
    div.setAttribute('class','mb-3')
    editBrandForm.appendChild(div)

    const newNameLabel = document.createElement('label')
    newNameLabel.setAttribute('class','form-label')
    newNameLabel.textContent = 'New brand name'
    div.appendChild(newNameLabel)

    const newNameInput = document.createElement('input')
    newNameInput.setAttribute('class','form-control new-name-input')
    newNameInput.setAttribute('name','newname')
    newNameInput.value = brandName
    div.appendChild(newNameInput)

    const formTextDiv = document.createElement('div')
    formTextDiv.setAttribute('class','form-text')
    formTextDiv.textContent = 'Choose the new name for the brand'
    div.appendChild(formTextDiv)

    const buttonContainer = document.createElement('div')
    buttonContainer.setAttribute('class','button-container')
    editBrandForm.appendChild(buttonContainer)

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
        
        editBrandForm.remove()

        await insertBrands(undefined)
    })

    editBrandForm.addEventListener('submit',async (e)=>{
        e.preventDefault()

        const formData = new FormData(editBrandForm)

        const newBrandName = Object.fromEntries(formData.entries())

        console.log(newBrandName)

        await editBrand(brandId,`${newBrandName.newname}`)

        await insertBrands(undefined)
    })

}



 
function removeBrandsExceptOne(brandId: number){
    const allRows = bodyTable?.querySelectorAll('tr')
    let brandIdCell: HTMLTableCellElement
    let buttonCell: HTMLTableCellElement
    let buttons: NodeListOf<HTMLButtonElement>
     
    if(allRows != undefined){
        for(let row of allRows){
            brandIdCell = row.querySelector('th') as HTMLTableCellElement
            if(brandIdCell.textContent === `${brandId}`){ // Desabilitar botones para editar y borrar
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

async function insertBrands(filterCharacters: string | undefined){
    bodyTable?.querySelector('tr')?.remove()

    const brands = await getBrands(filterCharacters)
    
    let row: HTMLTableRowElement 
    let headerCell: HTMLTableCellElement
    let dataCell: HTMLTableCellElement
    let tableButton: HTMLButtonElement

    if(!brands){
        return
    }

    for(let brand of brands){
        row = document.createElement('tr')
        row.setAttribute('class','body-row')
        headerCell = document.createElement('th')
        headerCell.setAttribute('scope','row')
        headerCell.setAttribute('class','brand-id')
        headerCell.textContent = `${brand.id}`
        row.appendChild(headerCell)

        dataCell = document.createElement('td')
        dataCell.setAttribute('class','brand-name')
        dataCell.textContent = brand.name
        row.appendChild(dataCell)

        dataCell = document.createElement('td')
        dataCell.setAttribute('class','button-cell')
        tableButton = document.createElement('button')
        tableButton.setAttribute('class','table-button edit-button')
        tableButton.setAttribute('title','Edit')
        dataCell.appendChild(tableButton)
        tableButton.addEventListener('click', ()=>{
            removeBrandsExceptOne(brand.id)
            insertEditBrandForm(brand.id,brand.name)
        })
        tableButton = document.createElement('button')
        tableButton.setAttribute('class','table-button delete-button')
        tableButton.setAttribute('title','Delete')
        dataCell.appendChild(tableButton)
        tableButton.addEventListener('click',()=>{
            
            removeBrandsExceptOne(brand.id)
            
            const container = document.createElement('div')
            container.setAttribute('class','container delete-brand-options')
            mainContainer?.appendChild(container)

            const h6 = document.createElement('h6')
            container.appendChild(h6)
            h6.textContent = `Do you want to send ${brand.name} to the recycle bin?` 

            const buttonContainer = document.createElement('div')
            buttonContainer.setAttribute('class','button-container')
            container.appendChild(buttonContainer)

            
            const yesButton = document.createElement('button')
            yesButton.setAttribute('class','btn btn-success')
            buttonContainer.appendChild(yesButton)
            yesButton.textContent = 'Yes'
            yesButton.addEventListener('click',async()=>{
                await fetch(`${FULL_APP_URL}/NewBrandServlet?brand-id=${brand.id}&definitive=0`,
                    {
                        method: 'DELETE'
                    }
                )

                container.remove()

                insertBrands(undefined)
            })

            const cancelButton = document.createElement('button')
            cancelButton.setAttribute('class','btn btn-secondary')
            buttonContainer.appendChild(cancelButton)
            cancelButton.textContent = 'Cancel'
            cancelButton.addEventListener('click',()=>{
                bodyTable?.querySelector('tr')
                container.remove()
                insertBrands(undefined)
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

    insertBrands(filterInput.value)
    
})

insertBrands(undefined)
