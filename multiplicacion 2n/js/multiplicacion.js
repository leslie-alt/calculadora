

const calculadora = document.getElementById("calculadora");

calculadora.addEventListener("submit", function(event) {
	event.preventDefault();

	const datos = new FormData(calculadora);
	const num1 = Number(datos.get("num1"));
	const num2 = Number(datos.get("num2"));

	console.log(num1);
	console.log(num2);
	console.log(num1 * num2);

	const respuesta = num1 * num2;
	const resultado = document.getElementById("resultado");

	resultado.textContent = respuesta;
});

