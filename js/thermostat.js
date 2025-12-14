var threshold = 2.0;		// umbral de temperatura cambia en grados Centigrados.

function setup() {
	// establecera llamada cuando cargue el body de la HTML.
	setPoint.addEventListener('change', updateDisplay, false);// añade escucha-eventos para todas las entradas.
	setInterval(changeTemperature, 50);// establece un tiempo de intervalo para empezar a cambiar la temperatura.
}

function updateDisplay() {
	setPointLabel.innerHTML = setPoint.value;// actualiza los labels desde los valores de entrada y salida.
	tempLabel.innerHTML = temperature.value;
	temperature.optimum = setPoint.value;// cambia el rango de la temperatura optima sobre la consigna:
	temperature.high = temperature.optimum + threshold;
	temperature.low = temperature.optimum - threshold;

	if (temperature.value >= temperature.high) {// actializa el estatus del systema basado sobre la temperatura optima.
		statusLabel.innerHTML = "procesando";// el sistema debe ser frio
	} else if (temperature.value <= temperature.low) {
		statusLabel.innerHTML = "acceso";// el sistema debe ser caliente
	} else {
		statusLabel.innerHTML = "denegado";// el sistema debe estar apagado
	}
}

function changeTemperature() {
	// la temperatura cambia basado en elestatus del sistema y condiciones de fuera
	switch (statusLabel.innerHTML) {
		case 'procesando':		// la temperatura debe bajar
			temperature.value -= Math.random();	// sustraer un numero entre 0 and 1
			break;
		case 'acceso': 		// la temperatura debe subir
			temperature.value += Math.random();	// add a number between 0 and 1
			break;
		case 'denegado':				// la temperatura debiera ir
			temperature.value += 2*Math.random() - 1; // añade un numero entre -1 and 1
			break;
	}
	updateDisplay();// actualiza el despliegue cuando la temperatura cambia.
}
