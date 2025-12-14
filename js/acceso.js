/*
__project__: "biometric"
__description__: "security"
__author__: "Héctor Rodríguez"
__email__: "coderhector@gmail.com"
__version__: "0.0.1"
__date__: "2018/01/08, 12:00pm."
__software__: "Javascript, html & css"
__site__: "Hecho en México"
*/
  function acceso(){

    var persona = (document.getElementById("usuario").value);// entrada por pantalla.
    //var mensaje = "Usuario NO AUTORIZADO..."+persona+'!'; // Respuesta negativa.
    var mensaje = "Usuario NO AUTORIZADO...!"; // Respuesta negativa.
    var usuarios = new Array(3); // Cantidad de usuarios-numero de database.
    var claves = new Array(3); // Cantidad de claves de usuario-numero de database.

    usuarios[0] = "juan"; // Usuario
    usuarios[1] = "pedro";
    usuarios[2] = "maria";

    claves[0] = "j1234"; // Password
    claves[1] = "p1234";
    claves[2] = "m1234";

    for (i=0; i<usuarios.length; i++){ // Cotejo de Acceso por lista
      if ((usuarios[i] == document.miFormulario.usuario.value.toLowerCase())
      && (claves[i] == document.miFormulario.password.value)){
        mensaje = "Bienvenido al sistema..."+(document.getElementById("usuario").value)+'!';
        break;
      }
    }
    if(mensaje){ // Cotejo de acceso
      document.getElementById("sale").innerHTML = mensaje;
    }

    if(!persona){ // Cotejo de aucensia de lleno de campo.
      document.getElementById("sale").innerHTML = "completa los campos";
    }
    //document.write(mensaje);
    document.miFormulario.botonLimpiar.click(); // limpia datos de acceso
    document.miFormulario.usuario.focus(); // inicia cotejo de datos de acceso
  };




/*
if(persona == usuarios[0]){
var bienvenida = "Welcome!!";
document.getElementById("txt-cabezal").innerHTML = bienvenida;
}
*/
