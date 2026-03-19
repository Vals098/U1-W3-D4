//creo il tabellone vuoto
const tabelle = []

const numeroDiCaselle = function () {
  const section = document.getElementById('tombola')
//per ogni i crea una casella, ovvero un div
  for (let i = 1; i <= 90; i++) {
    const casella = document.createElement('div')
    //dalle la classe css 'casella'
    casella.classList.add('casella')
//crea un h3 che abbia ogni valore di 'i'
    const casellaValue = document.createElement('h3')
    casellaValue.innerText = i
// 'appendi' tutto nel mio html
    casella.appendChild(casellaValue)
    section.appendChild(casella) 
  }
}

numeroDiCaselle()

const button = document.getElementById('estrai')
//al click del bottone deve uscire un numero random tra 1 e 90
button.addEventListener('click', function(){
    const numeroEstratto = Math.ceil(Math.random()* 90)
    console.log('ESTRAZIONE: ', numeroEstratto)
//mostra numero estratto
    const mostraNumero = document.getElementById('mostraEstratto')
    mostraNumero.innerText = numeroEstratto

//prendo tutte le caselle
    const caselle = document.querySelectorAll('.casella')
//le guardo una per una
    caselle.forEach((casella) => {
        //trasformo il numero nella casella in da stringa a numero
        const numero = parseInt(casella.innerText)
        //così da poter chiedere il confronto con i numeri estratti.
        if (numero === numeroEstratto){
            //se verificata la casella viene evidenziata
            casella.classList.add('evidenzia')
        }
    })

})




