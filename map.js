/*metodo map*/
const nums = [1,2,3,4,5]

let resultado = nums.map(function(valor){


})

console.log(resultado)

/*desconto de produtos*/

const produtos = [
    {nome: "Banana",preco: 3},
    {nome: "Berinjela",preco: 2},
    {nome: "Laranja",preco: 4 }

]

const produtosDesconto = produtos.map(function(produto){

    return{

  nome: produto.nome,
  preco: produtos.preco - (produto.preco * 0.10)


    }


  })

  console.log(produtos)
  console.log(produtosDesconto)

  /*reduce*/

const produtos1 = [
    {nome: "Banana",preco: 3},
    {nome: "Berinjela",preco: 2},
    {nome: "Laranja",preco: 4 }

]

const total = produtos.reduce(function(soma,produtos1){
    return soma + produtos1.preco

},5)
console.log(total)

/*filter - filtra valores */

let numeros = [8,4,7,6,20]
let pares = numeros.filter(n => n % 2 === 0)
console.log(pares)

let number = [10,20,80,6,9,7]
let maior = numbers.filter(n => n > 20)
console.log(maior)

/*includes()*/
let cores = ["rosa","vermelho"]
console.log(cores.includes("verde"))

/*some()*/
let valores = [2,58,100,56,2,6,8]

let temImpar = valores.some(n =>n % 2 !== 0)
console.log(temImpar)

//every()
let todosPares = valores.every(n=> n % 2 !== 0)
console.log(todosPares)//true


let alunos = [
{nome: "Ana", nota: 8},
{nome:"João", nota: 5},
{nome:"Carlos", nota: 7},
]

let reprovado = alunos.every(a => a.nota >= 5 )



