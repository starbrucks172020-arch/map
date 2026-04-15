let filmes = [

    { titulo:'Vingadores', duracao: 180 , genero: 'Ação',nota:7.5},
    
    {titulo:'Cruella', duracao : 120 , genero : 'Drama',nota:8.5},

    {titulo:'As Branquelas',duracao: 109 , genero: 'Comédia', nota:10},

    {titulo:'Parasita', duracao: 132 , genero: 'Drama' ,nota:5},

    {titulo:'Tô Rica ', duracao: 130, genero: 'Comédia', nota:8 },

    {titulo:'Intocáveis', duracao: 145 , genero:'Animação', nota:7}


] 

/* map contendo apenas os titulos dos filmes*/
let filme = filmes.map(f => f.titulo)
console.log(filme)

/*filter - filme maior que 2 horas */
let duracao = filmes.filter(d => d.duracao > 120)
console.log(duracao)

let totalDuracao = filmes.reduce((acc, f) => acc + f.duracao, 0);
console.log(totalDuracao);
/*reduce somar duracao total dos filmes
const duracaoTotal = filmes.reduce((){
    

},0)

console.log(total)
*/

/*find  */
const notaMaior = filmes.every( n => n.nota > 9);
console.log(notaMaior)

/* some para verificar se existe um filme com nota menor que 5*/
let notaFilme = filmes.some(n =>n.nota > 6)
console.log(notaFilme)

/*every para verificar se todos os filmes têm nota maior que 6 */
filmes.splice(1,2,{
    titulo:'Homem-Aranha',
    duracao: 150,
    genero: 'Ação',
    nota: 7.5
})










