var schermo = document.getElementById("schermo");
// FUNZIONE CHE INTERCETTA I VALORI DEI TASTI PREMUTI DA UTENTE

function aggiungi(s){
    schermo.value += s;
    const regexCalcolatrice = /^\d+\s*[\+\-\*\/]\s*\d+[\=]$/;
    // ho corretto questa riga perché la stringa si verificafa vera all'inserimento del secondo numero
    // però così diventava impossibile avere un secondo numero di due cifre, mentre ora il calcolo parte solo quando in fondo alla stringa vede "="
    if (regexCalcolatrice.test(schermo.value)){
        if (schermo.value.includes("+")){
            console.log(`contiene il segno: ${schermo.value}`);
            somma(schermo.value)
        }else if (schermo.value.includes("-")){
            console.log(`contiene il segno: ${schermo.value}`);
            sottrazione(schermo.value)
        }else if(schermo.value.includes("/")){
            console.log(`contiene il segno: ${schermo.value}`);
            divisione(schermo.value)
        }else if(schermo.value.includes("*")){
            console.log(`contiene il segno: ${schermo.value}`);
            moltiplicazione(schermo.value)
        }   
    }
}

function cancella(){
    schermo.value = "";
}


async function somma(formula) {
            console.log("Formula: " + formula);
            const operators = formula.split("+")
            const n1 = operators[0];
            const n2 = operators[1];
            console.log("Operatore 1: " + operators[0]);
            console.log("Operatore 2: " + operators[1]);   
            const response = await fetch('http://localhost:3000/api/somma', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ n1, n2 })
            });
            const data = await response.json();
            //document.getElementById('risultato').innerText = "Risultato: " + data.risultato;
            schermo.value=data.risultato
}

async function sottrazione(formula) {
            console.log("Formula: " + formula);
            const operators = formula.split("-")
            const n1 = operators[0];
            const n2 = operators[1];
            console.log("Operatore 1: " + operators[0]);
            console.log("Operatore 2: " + operators[1]);   
            const response = await fetch('http://localhost:3000/api/sottrazione', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ n1, n2 })
            });
            const data = await response.json();
            //document.getElementById('risultato').innerText = "Risultato: " + data.risultato;
            schermo.value=data.risultato
}

async function divisione(formula) {
            console.log("Formula: " + formula);
            const operators = formula.split("/")
            const n1 = operators[0];
            const n2 = operators[1];
            console.log("Operatore 1: " + operators[0]);
            console.log("Operatore 2: " + operators[1]);   
            const response = await fetch('http://localhost:3000/api/divisione', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ n1, n2 })
            });
            const data = await response.json();
            //document.getElementById('risultato').innerText = "Risultato: " + data.risultato;
            schermo.value=data.risultato
}

async function moltiplicazione(formula) {
            console.log("Formula: " + formula);
            const operators = formula.split("*")
            const n1 = operators[0];
            const n2 = operators[1];
            console.log("Operatore 1: " + operators[0]);
            console.log("Operatore 2: " + operators[1]);   
            const response = await fetch('http://localhost:3000/api/moltiplicazione', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ n1, n2 })
            });
            const data = await response.json();
            //document.getElementById('risultato').innerText = "Risultato: " + data.risultato;
            schermo.value=data.risultato
}