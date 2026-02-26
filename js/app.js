document.addEventListener('DOMContentLoaded', function (){
    //Seleccionar los elementos d la interfaz
    const email = {
        email : '',
        cc: '',
        asunto: '',
        mensaje: ''
        
    }

    const inputEmail = document.querySelector('#email');
    const inputAsunto = document.querySelector('#asunto');
    const textareaMensaje = document.querySelector('#mensaje');
    const formulario = document.querySelector('#formulario')
    const btnSubmit = document.querySelector('#formulario button[type="submit"]')
    const btnReset = document.querySelector('#formulario button[type="reset"]')
    const spinner = document.querySelector('#spinner')
    const inputCc = document.querySelector('#cc')

    //Asignar eventos
    inputEmail.addEventListener('input', validar)
    inputAsunto.addEventListener('input', validar)
    textareaMensaje.addEventListener('input', validar)
    inputCc.addEventListener('input',validar)

    formulario.addEventListener('submit', enviarEmail) 
    
    btnReset.addEventListener('click', function (e) {
        e.preventDefault();
        resetFormulario()
    })


    function enviarEmail(e) {
        e.preventDefault()
        spinner.classList.add('flex');
        spinner.classList.remove('hidden');

        setTimeout(() => {
            spinner.classList.remove('flex');
            spinner.classList.add('hidden');
            resetFormulario()

            //Alerta
            const alertaExito = document.createElement('P');
            alertaExito.classList.add('bg-green-500', 'text-white', 'p-2', 'text-center', 'rounded-lg', 'mt-10', 
            'font-bold','text-sm', 'uppercase');
            alertaExito.textContent='Mensaje enviado correctamente';
            formulario.appendChild(alertaExito)
            setTimeout(() => {
                alertaExito.remove()
            }, 3000);
        }, 3000);
    }

    //Funcion para obtener la informacion
    function validar(e){
        if(e.target.value.trim() === ''){
            //Enviamos a la funcion mostrar alerta el id (email/asunto/mensaje) el padre del evento donde se esta disparando que seria un div.
            
            if(e.target.id != 'cc'){
                mostrarAlerta(`El campo ${e.target.id} es obligatorio.` , e.target.parentElement)
                email[e.target.name] = '';
                comprobarEmail()
                return
            }
        } 

        if(e.target.id === "email"){
            emailValido = validarEmail(e.target.value)
            if (!emailValido){
                mostrarAlerta(`El email debe ser valido.`, e.target.parentElement)
                email[e.target.name] = '';
                comprobarEmail()
                return
            }
        }

        if(e.target.id === "cc" &&  e.target.value.trim() != ''){
            emailValido = validarEmail(e.target.value)
            if (!emailValido){
                mostrarAlerta(`El Cc debe tener formato valido.`, e.target.parentElement)
                email[e.target.name] = '';
                comprobarEmail()
                return
            }
        }
        
        limpiarAlerta(e.target.parentElement)

        //Asignar los valores
        //email [el name del target en el que se encuentra ahora(email/asunto/mensaje)]
        email[e.target.name] = e.target.value.trim().toLowerCase()
        //Comprobar el objeto de email
        comprobarEmail()
    }

    function mostrarAlerta(mensaje, referencia) {    
        limpiarAlerta(referencia)
        //Generar alerta html
        const error = document.createElement('P')
        error.textContent = mensaje
        error.classList.add('bg-red-400', 'text-white', 'text-center', 'p-2')
        //Inyectar el error al final del div donde se dispara el evento.
        referencia.appendChild(error)
    }
    
    //Comprueba si ya existe la alerta en la referencia (div padre) utilizando la clase bg-red-400 , ya que solo se usa en alertas.
    function limpiarAlerta(referencia) {
        const alerta = referencia.querySelector('.bg-red-400')
        if (alerta){
            alerta.remove()
        }
    }

    function validarEmail(email){
        const regex =  /^\w+([.-_+]?\w+)*@\w+([.-]?\w+)*(\.\w{2,10})+$/
        return regex.test(email)
    }

    function comprobarEmail() {
        // console.log(Object.values(email).includes(''))
        //Retorna true si al menos un valor del objeto email esta vacio
        console.log(email)
        const {cc, ...obligatorios} = email
        const hayErrores = formulario.querySelector('.bg-red-400');

        if (Object.values(obligatorios).includes('') || hayErrores){
            btnSubmit.classList.add('opacity-50');
            btnSubmit.disabled = true;
            return  
        } 
            btnSubmit.classList.remove('opacity-50');
            btnSubmit.disabled = false;
    }

    function resetFormulario() {
        //Reiniciar objeto
        email.email = ''
        email.asunto= ''
        email.mensaje= ''
        email.cc= ''

        formulario.reset();
        
        comprobarEmail()
    }
})