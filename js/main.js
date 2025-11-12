const titulo = document.createElement('h2')
titulo.textContent = '¿Qué estás haciendo Ratatouille? 🐁'
document.body.appendChild(titulo)

const boton = document.createElement('button')
boton.textContent = 'Soy un botón'
boton.classList.add('btn-estilo')
document.body.appendChild(boton)


const mensaje = document.createElement('p')
mensaje.textContent = 'Pasa el ratón sobre el botón'
mensaje.classList.add('p-estilo')
document.body.appendChild(mensaje)

boton.addEventListener('mouseover', () => { 
    mensaje.textContent = 'El ratón está sobre el botón'
})

boton.addEventListener('mouseout', () => { 
    mensaje.textContent = 'El ratón ha salido del botón'
})

boton.addEventListener('mousedown', () => { 
    mensaje.textContent = 'Has clicado el botón'
})

boton.addEventListener('dblclick', () => { 
    mensaje.textContent = 'Has hecho doble clic en el botón'
})

boton.addEventListener('contextmenu', (event) => {
    event.preventDefault() // Evita que se abra el menú del botón secundario
    mensaje.textContent = 'Has pulsado el botón secundario del ratón'
})

