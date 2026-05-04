let nombre=document.getElementById("nombre")
let edad=document.getElementById("edad")
let curso=document.getElementById("curso")
let maestros=document.getElementById("maestros")

let boton=document.getElementById("boton")
let div=document.getElementById("div")
 
boton.addEventListener("click",zzz)
let arreglo=[]


function zzz(){


    const persona={
nombre: nombre.value,
edad: edad.value,
curso: curso.value,
maestros: maestros.value



    }

arreglo.push(persona)

div.innerHTML = div.innerHTML + 
 `<div>
 <p>${persona.nombre}</p>
 <p>${persona.edad}</p>
 <p>${persona .curso}</p>
 <p>${persona .maestros}</p>
 </div>`

}