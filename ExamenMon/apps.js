const inputNombre = document.querySelector(".nombre");
const inpuEmail = document.querySelector(".email");
const inputEdad = document.querySelector(".edad");
const inputPais = document.querySelector(".pais");
const saludo = document.querySelector(".saludar");
const btnGuardar = document.querySelector(".btnGuardar");
const mosrtrarInfo = document.getElementById(".mostrarInfo");


const textoGuardado = localStorage.getItem('texto');

if(textoGuardado !=""){
    saludo.textContent = `Guardado:${textoGuardado}`;
}

btnGuardar.addEventListener("click",()=>{
    const texto = inputNombre.value;
    const email = inpuEmail.value;
    const edad = inputEdad.value;
    const pais = inputPais.value;

    if(texto==""|| email=="" || edad=="" || pais==""){
        mosrtrarInfo.innerHTML = "Hay un campo vacio";
    }else{

    saludo.textContent = `Hola:${texto} ${email} ${edad} ${pais}`;

    mosrtrarInfo = saludo.textContent;
    if (texto != "") {
        localStorage.setItem('nombre',texto);
        localStorage.setItem('email',email);
        localStorage.setItem('edad',edad);
        localStorage.setItem('pais',pais);
    }
}
});
