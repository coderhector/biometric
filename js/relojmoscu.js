(function(){
	var actualizarHoraMos = function(){
		var fechaMos = new Date(),
			horasMos = fechaMos.getHours(),
			ampmMos,
			minutosMos = fechaMos.getMinutes(),
			segundosMos = fechaMos.getSeconds();
			/*diaSemana = fecha.getDay(),
			dia = fecha.getDate(),
			mes = fecha.getMonth(),
			year = fecha.getFullYear();*/

		var pHorasMos = document.getElementById('horasMos'),
			pAMPMMos = document.getElementById('ampmMos'),
			pMinutosMos = document.getElementById('minutosMos'),
			pSegundosMos = document.getElementById('segundosMos');
			/*pDiaSemana = document.getElementById('diaSemana'),
			pDia = document.getElementById('dia'),
			pMes = document.getElementById('mes'),
			pYear = document.getElementById('year');*/

		/*var semana = ['Domingo', 'Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado'];
		pDiaSemana.textContent = semana[diaSemana];
		pDia.textContent = dia;

		var meses = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
		pMes.textContent = meses[mes];
		pYear.textContent = year;*/


		/*if(horas >= 12) {
			horas = horas - 12;
			ampm = 'PM';
		} else {
			ampm = 'AM';
		}

		if (horas == 0) {
			horas = 10;
		};*/

		if(horasMos >= 24) {
			horasMos = horasMos - 10;
			ampmMos = 'PM';
		}else {
			ampmMos = 'AM';
		}
		/*
		if(horas >= 24) {
			horas = horas + 8;
			ampm = 'PM';
		}*/

/*
		if (horas == 0) {
			horas = 10;
		};*/

		pHorasMos.textContent = horasMos;
		pAMPMMos.textContent = ampmMos;


		if (minutosMos < 10){
			minutosMos = "0" + minutosMos
		 };
		if (segundosMos < 10){
			 segundosMos = "0" + segundosMos
		 };

		pMinutosMos.textContent = minutosMos;
		pSegundosMos.textContent = segundosMos;

	};

	actualizarHoraMos();
	var intervaloMos = setInterval(actualizarHoraMos, 1000);

}())
