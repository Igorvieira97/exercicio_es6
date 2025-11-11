const alunos = [
  { nome: 'IGOR', nota: 4 },
  { nome: 'MATHEUS', nota: 8 },
  { nome: 'CAROL', nota: 5 },
  { nome: 'MILENA', nota: 9 },
  { nome: 'LUCAS', nota: 10 }
];

const filtrarAprovados = (lista) => {
    return lista.filter(aluno => aluno.nota >= 6)
}

const aprovados = filtrarAprovados(alunos)

console.log('Alunos aprovados:')
aprovados.forEach(aluno => console.log(`${aluno.nome} - Nota: ${aluno.nota}`));