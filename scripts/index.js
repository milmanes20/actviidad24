// Esta es la base de datos de nuestros usuarios
const baseDeDatos = {
  usuarios: [
    {
      id: 1,
      name: "Steve Jobs",
      email: "steve@jobs.com",
      password: "Steve123",
    },
    {
      id: 2,
      name: "Ervin Howell",
      email: "shanna@melissa.tv",
      password: "Ervin345",
    },
    {
      id: 3,
      name: "Clementine Bauch",
      email: "nathan@yesenia.net",
      password: "Floppy39876",
    },
    {
      id: 4,
      name: "Patricia Lebsack",
      email: "julianne.oconner@kory.org",
      password: "MysuperPassword345",
    },
  ],
};

// ACTIVIDAD

// Paso a paso:

// 1) Escuchar el evento necesario para reaccionar cuando la persona
// haga click en el botón iniciar sesión.
const loginBtn = document.querySelector('.login-btn');
const emailInput = document.getElementById('email-input');
const passwordInput = document.getElementById('password-input');
const loader = document.getElementById('loader');
const errorContainer = document.getElementById('error-container');
const form = document.querySelector('form');
const main = document.querySelector('main');


// 2) El proceso de inicio de sesión deberá tener una demora de 3 segundos.
// Deberás agregar la función correspondiente para simular dicha demora.



// Función para mostrar el mensaje de error
const showError = () => {
  loader.classList.add('hidden');
  errorContainer.classList.remove('hidden');
  errorContainer.innerHTML = '<small>Alguno de los datos ingresados son incorrectos</small>';
};

// 2) Escuchar el evento de clic
loginBtn.addEventListener('click', () => {
  const email = emailInput.value;
  const password = passwordInput.value;

  // 3) Ocultar errores previos y mostrar el loader
  errorContainer.classList.add('hidden');
  loader.classList.remove('hidden');

  // Simular la demora de 3 segundos
  setTimeout(() => {
    // 4) Realizar las validaciones
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // 4.1) Validar formato de email
    if (!emailRegex.test(email)) {
      showError();
      return;
    }

    // 4.2) Validar longitud de la contraseña
    if (password.length < 5) {
      showError();
      return;
    }

    // 4.3) Validar credenciales en la base de datos
    const userFound = baseDeDatos.usuarios.find(user => user.email === email && user.password === password);
    if (!userFound) {
      showError();
      return;
    }

    // 5) Si todo es correcto, ocultar el formulario y mostrar mensaje de bienvenida
    loader.classList.add('hidden');
    form.classList.add('hidden');
    main.innerHTML = "<h1> Bienvenido al sitio 😀 </h1>";

  }, 3000);
});
/* 
TIPS:
  - Puedes averiguar acerca de la manera de validar el formato de un email utilizando Javascript, buscando
    en internet frases como "Validar email con Javascript o similar".

  - Recuerda que puedes seleccionar y manipular los elementos del archivo index.html, usando los
    recursos que Javascript te ofrece para ello. Además, en el archivo styles.css tiene algunas clases y 
    estilos predefinidos para ayudarte a completar la actividad.

  - También te dejamos algunos mensajes que te pueden ser de utilidad:
  
   Mensaje de error => <small>Alguno de los datos ingresados son incorrectos</small>

   Mensaje de bienvenida => "<h1> Bienvenido al sitio 😀 </h1>";

   ¡Manos a la obra!
 */
