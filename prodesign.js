/*
document.addEventListener("DOMContentLoaded", function() {
	alert("Acceptar cookies");
});
*/
function AmagarCookies() {
	const Cookie = document.getElementById('NotificacioCookies');
	Cookie.style.display = "none"
}

function Formulari() {
	const Nom1 = document.getElementById('nom').value;
	const Correu1 = document.getElementById('correu').value;
	document.getElementById("resposta").innerHTML = `Ho sento ${Nom1}, no s'ha pogut enviar`;
}
