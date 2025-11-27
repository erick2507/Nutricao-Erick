var tituloPagina = document.getElementById('titulo-pagina');
tituloPagina.textContent = "Erick Nutrição";

var nome = document.getElementById('nome');
nome.textContent = "Joana";

var celulaPeso = document.getElementById('peso');
var peso = celulaPeso.textContent;

if (peso < 0 ) {
 celulaPeso.textContent = "peso invalido";
}

var celulaAltura = document.getElementById('altura');
var altura = celulaAltura.textContent;

if (altura < 0 ) {
  celulaAltura.textContent = "altura invalida";
}