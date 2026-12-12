import {FULL_APP_URL} from './variables.js'

const mainContainer = document.getElementById('main-container')
const form = document.getElementById('add-brand-form') as HTMLFormElement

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

function formSubmitted(brandName: string){
    const submitButton = form.querySelector('.btn')
    submitButton?.setAttribute('disabled','true')
    const input = form.querySelector('input')
    if(input){
        input.value = ''
    }

    const alert = document.createElement('div')
    alert.setAttribute('class','alert alert-success')
    alert.setAttribute('role','alert')
    alert.textContent = `The brand ${brandName} has been saved`
    mainContainer?.appendChild(alert)

    setTimeout(()=>{
        submitButton?.removeAttribute('disabled')
        alert.remove()
    },4000)
}


form?.addEventListener('submit',async(event)=>{
    event.preventDefault()

    const formData = new FormData(form)

    const brandInfo = Object.fromEntries(formData.entries())

    console.log("Añadiendo marca a la base de datos")

    const response = await fetch(`${FULL_APP_URL}/NewBrandServlet?brand-name=${brandInfo.name}`,
        {
            method: 'POST'
        }
        )
    if(response.status === 201){
            formSubmitted(`${brandInfo.name}`)
        }
    if(response.status === 400){
            displayError()
        }
})