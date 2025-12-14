var zoom = function(){
    var thumb = document.getElementById("thumb");
    var imagen = document.getElementById("imagen");
    if(thumb.className == "thumb") {
        thumb.className = "thumb grande";
    } else {
        thumb.className = "thumb";
    }
    if(imagen.className == "imagen") {
        imagen.className = "imagen grande2";
    } else {
        imagen.className = "imagen";
    }
}

/*
var zoom2 = function(){
    var thumb2 = document.getElementById("thumb2");
    if(thumb2.className == "thumb2") {
        thumb2.className = "thumb2 grande2";
    } else {
        thumb2.className = "thumb2";
    }
}
*/
