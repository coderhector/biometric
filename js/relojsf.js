(function(){
	var actualizarHoraSF = function(){
		var fechaSF = new Date(),
			horasSF = fechaSF.getHours(),
			ampmSF,
			minutosSF = fechaSF.getMinutes(),
			segundosSF = fechaSF.getSeconds();
			/*diaSemana = fecha.getDay(),
			dia = fecha.getDate(),
			mes = fecha.getMonth(),
			year = fecha.getFullYear();*/

		var pHorasSF = document.getElementById('horasSF'),
			pAMPMSF = document.getElementById('ampmSF'),
			pMinutosSF = document.getElementById('minutosSF'),
			pSegundosSF = document.getElementById('segundosSF');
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

		if(horasSF >= 12){
			horasSF = horasSF -2;
			ampmSF = 'PM';
		}else{
			ampmSF = 'AM';
		}

/*
		if (horasSF == 0) {
			horasSF = 10;
		};
*/
		pHorasSF.textContent = horasSF;
		pAMPMSF.textContent = ampmSF;


		if (minutosSF < 10){
			minutosSF = "0" + minutosSF
		 };
		if (segundosSF < 10){
			 segundosSF = "0" + segundosSF
		 };

		pMinutosSF.textContent = minutosSF;
		pSegundosSF.textContent = segundosSF;

	};

	actualizarHoraSF();
	var intervaloSF = setInterval(actualizarHoraSF, 1000);

}())
