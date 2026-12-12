import {FULL_APP_URL} from './variables.js'

const mainContainer = document.getElementById('main-container')
const form = document.getElementById('add-product-type-form') as HTMLFormElement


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

    await fetch(`${FULL_APP_URL}/NewTypeServlet?type-name=${productTypeInfo.name}`,
        {
            method: 'POST'
        }
    )

    formSubmitted(`${productTypeInfo.name}`)

})