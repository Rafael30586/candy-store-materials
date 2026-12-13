import {FULL_APP_URL} from './variables.js'

const mainContainer = document.getElementById('main-container')
const form = document.getElementById('add-product-type-form') as HTMLFormElement

function displayError(){
    const alertDiv = document.createElement('div')
    alertDiv.setAttribute('class','alert alert-danger')
    alertDiv.setAttribute('role','alert')
    alertDiv.textContent = 'An error has ocurred'

    mainContainer?.appendChild(alertDiv)
    const input = form.querySelector('input')
    if(input){
        input.value = ''
    }
    input?.setAttribute('disabled','true')

    setTimeout(()=>{
        alertDiv.remove()
        input?.removeAttribute('disabled')
    },4000)
}


function formSubmitted(typeName: string){
    const submitButton = form.querySelector('.btn')
    submitButton?.setAttribute('disabled','true')
    const input = form.querySelector('input')
    if(input){
        input.value = ''
    }

    const alert = document.createElement('div')
    alert.setAttribute('class','alert alert-success')
    alert.setAttribute('role','alert')
    alert.textContent = `The brand ${typeName} has been saved`
    mainContainer?.appendChild(alert)

    setTimeout(()=>{
        submitButton?.removeAttribute('disabled')
        alert.remove()
    },4000)
}



form?.addEventListener('submit',async(e)=>{

    e.preventDefault()

    const formData = new FormData(form)

    const productTypeInfo = Object.fromEntries(formData.entries())

    const response = await fetch(`${FULL_APP_URL}/NewTypeServlet?type-name=${productTypeInfo.name}`,
        {
            method: 'POST'
        }
    )

    if(response.status === 201){
        formSubmitted(`${productTypeInfo.name}`)
    }
    if(response.status === 400){
        displayError()
    }

})