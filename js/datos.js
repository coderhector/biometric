
// Entrda de datos por pantalla.
function cantidadDatos(){
  var homoclave = "acceso";

  // Asignar datos de entrada por pantalla.
  dato = Array(prompt("DIGITE HOMOCLAVE : "));

  function denegada(){
    if(dato != homoclave){
        var denegada = "R E J E C T E D !";
        document.getElementById("denegada").innerHTML = denegada;
        //var carga = document.getElementById("loader").innerHTML;
    }
  };
  denegada();

  if(dato == homoclave){
    document.write("ir a home<br>");
    document.write("Enlazar: control.html");

  }
};
cantidadDatos();


/*
// Asignar datos de entrada por persona.
function nombre(){
  var nombre = dato[0];
  return nombre;
};

function imms(){
  var imms = dato[1];
  return imms;
};

function celular(){
  var celular = dato[2];
  return celular;
};

function password(){
  var password = dato[3];
  return password;
};
*/
