let nombrem=document.getElementById("nombrem")
let edadm=document.getElementById("edadm")
let nombred=document.getElementById("nombred")
let raza=document.getElementById("raza")

let boton=document.getElementById("boton")
let div=document.getElementById("div")
 
boton.addEventListener("click",zzz)
let arreglo=[]


function zzz(){


    const persona={
nombrem: nombrem.value,
edadm: edadm.value,
nombred: nombred.value,
raza: raza.value



    }

arreglo.push(persona)

div.innerHTML = div.innerHTML + 
 `<div>
 <p>${persona.nombrem}</p>
 <p>${persona.edadm}</p>
 <p>${persona .nombred}</p>
 <p>${persona .raza}</p>
 </div>`

}