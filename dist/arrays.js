"use strict";

var alunos = [{
  nome: 'IGOR',
  nota: 4
}, {
  nome: 'MATHEUS',
  nota: 8
}, {
  nome: 'CAROL',
  nota: 5
}, {
  nome: 'MILENA',
  nota: 9
}, {
  nome: 'LUCAS',
  nota: 10
}];
var filtrarAprovados = function filtrarAprovados(lista) {
  return lista.filter(function (aluno) {
    return aluno.nota >= 6;
  });
};
var aprovados = filtrarAprovados(alunos);
console.log('Alunos aprovados:');
aprovados.forEach(function (aluno) {
  return console.log("".concat(aluno.nome, " - Nota: ").concat(aluno.nota));
});