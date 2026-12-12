import {FULL_APP_URL} from './variables.js'

const mainContainer = document.getElementById('main-container')
const form = document.getElementById('add-brand-form') as HTMLFormElement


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


form?.addEventListener('submit',async(e)=>{
    e.preventDefault()

    const formData = new FormData(form)

    const brandInfo = Object.fromEntries(formData.entries())

    console.log("Añadiendo marca a la base de datos")

    await fetch(`${FULL_APP_URL}/NewBrandServlet?brand-name=${brandInfo.name}`,
        {
            method: 'POST'
        }
    )

    formSubmitted(`${brandInfo.name}`)

})