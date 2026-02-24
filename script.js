let valor_a = Number(prompt("sua nota do primeiro bimestre"));
let valor_b = Number(prompt("sua nota do segundo bimestre"));
let valor_c = Number(prompt("sua nota do terceiro bimestre"));
let valor_d = Number(prompt("sua nota do quarto bimestre"));

let resultado = (valor_a + valor_b + valor_c + valor_d) /4;
alert(resultado);
if (resultado >= 7) {
    alert("você está aprovado")
};else{
    alert("você está reprovada")
};