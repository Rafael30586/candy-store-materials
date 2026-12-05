import {FULL_APP_URL} from './variables.js'

interface Brand{
    id: number,
    name: string
}

const bodyTable = document.getElementById('body-table')

function removeBrandsExceptOne(brandId: number){
    const allRows = bodyTable?.querySelectorAll('tr')
    let brandIdCell: HTMLTableCellElement
    let buttonCell: HTMLTableCellElement
    let buttons: NodeListOf<HTMLButtonElement>
     

    // console.log(allRows)

    if(allRows != undefined){
        for(let row of allRows){
            brandIdCell = row.querySelector('th') as HTMLTableCellElement
            if(brandIdCell.textContent === `${brandId}`){ // Desabilitar botones para editar y borrar
                buttonCell = row.querySelector('.button-cell') as HTMLTableCellElement
                //buttonCell.remove()
                buttons = buttonCell.querySelectorAll('button')
                for(let button of buttons){
                    button.remove()

                }
                // Continuar desde acá
                continue
            }
            //console.log(row)
            row.remove()
        }
    }
}

async function getBrands(): Promise<Brand[]>{
    const response = await fetch(`${FULL_APP_URL}/ShowBrandsServlet`)
    
        if(!response.ok){
            throw new Error(`HTTP error: ${response.status}`)
        }
    
        const brands: Brand[] = await response.json()
    
        return brands
}

async function insertBrands(){
    const brands = await getBrands()
    
    let row: HTMLTableRowElement 
    let headerCell: HTMLTableCellElement
    let dataCell: HTMLTableCellElement
    let tableButton: HTMLButtonElement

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
        })
        tableButton = document.createElement('button')
        tableButton.setAttribute('class','table-button delete-button')
        tableButton.setAttribute('title','Delete')
        dataCell.appendChild(tableButton)
        row.appendChild(dataCell)

        bodyTable?.appendChild(row)

    }


}



insertBrands()
