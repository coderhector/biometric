(function(){
	var actualizarHoraMex = function(){
		var fechaMex = new Date(),
			horasMex = fechaMex.getHours(),
			ampmMex,
			minutosMex = fechaMex.getMinutes(),
			segundosMex = fechaMex.getSeconds();
			/*diaSemana = fecha.getDay(),
			dia = fecha.getDate(),
			mes = fecha.getMonth(),
			year = fecha.getFullYear();*/

		var pHorasMex = document.getElementById('horasMex'),
			pAMPMMex = document.getElementById('ampmMex'),
			pMinutosMex = document.getElementById('minutosMex'),
			pSegundosMex = document.getElementById('segundosMex');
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


		if(horasMex >= 12) {
			horasMex = horasMex;
			ampmMex = 'PM';
		}else {
			ampmMex = 'AM';
		}
		/*
		if(horasMex <= 0){
			horasMex = horasMex - 12;
			ampmMex = 'AM';
		}
*/
/*
		if (horasMex == 0) {
			horasMex = 10;
		};
*/

		pHorasMex.textContent = horasMex;
		pAMPMMex.textContent = ampmMex;


		if (minutosMex < 10){
			minutosMex = "0" + minutosMex
		 };
		if (segundosMex < 10){
			 segundosMex = "0" + segundosMex
		 };

		pMinutosMex.textContent = minutosMex;
		pSegundosMex.textContent = segundosMex;

	};

	actualizarHoraMex();
	var intervaloMex = setInterval(actualizarHoraMex, 1000);

}())
