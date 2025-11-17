var contagem = 1
var contagem2 = 1
var cor1, cor2
function adicionar() {
    var texto = document.getElementById("Nota").value;
    var checkbox = document.getElementById("Check").checked;
    if(texto==""){
        alert("Nao ")
    }
    else
    if (checkbox == false) {
        var criar = document.createElement("li");
        criar.innerText = texto
        criar.id = "nota"
        criar.className = "Muito"
        var container = document.getElementById("Lnao");
        container.appendChild(criar);
        if (contagem == 1) {
            cor1 = "blue"
            contagem++
        }

        else {
            if (contagem == 2) {
                cor1 = "green"
                contagem++

            }

            else {
                if (contagem == 3) {
                    cor1 = "purple"
                    contagem = 1
                }
            }
        }
        criar.style.color = cor1
    }
    else {
        var criar = document.createElement("li");
        criar.innerText = texto
        criar.id = "nota"
        criar.className = "Muito"
        var container = document.getElementById("Lurgente");
        container.appendChild(criar);
        if (contagem2 == 1) {
            cor2 = "blue"
            contagem2++
        }
        else {
            if (contagem2 == 2) {
                cor2 = "green"
                contagem2++
            }
            else {
                if (contagem2 == 3) {
                    cor2 = "purple"
                    contagem2 = 1
                }
            }
        }
        criar.style.color = cor2
    }
}
function remover2() {

    var container = document.getElementById("Lnao");
    var remover = container.lastElementChild; // <-- CORRIGIDO

    if(!remover){
        alert("não tem");
        return;
    }

    cor1 = remover.style.color; // <-- AGORA SEM ERRO

    if (cor1 === "blue") {
        contagem = 1;
    }
    else if (cor1 === "green") {
        contagem = 2;
    }
    else if (cor1 === "purple") {
        contagem = 3;
    }

    remover.remove();
}

function tudo() {
    var remover = document.getElementsByClassName("Muito")
    while (remover.length > 0) {
        remover[0].remove()
        contagem = 1
        contagem2 = 1

    }
}
// function remover1() {
//     const remover = document.getElementById("Lurgente").lastChild
//     if(remover == null){
//         return alert("não tem")
//     }
//     else{
//         remover.remove()
//         cor2 = document.getElementById("Lurgente").lastChild.style.color
//         if (cor2 = "blue") {
//             contagem2 = 1
//         }
//         else {
//             if (cor2 = "green") {
//                 contagem2 = 2
//             }
//             else {
//                 if (cor2 = "purple") {
//                     contagem2 = 3
//                 }
//             }
//         }

//     }
// }

function remover1() {

    var container = document.getElementById("Lurgente");
    var remover = container.lastElementChild; // <-- CORRIGIDO

    if(!remover){
        alert("não tem");
        return;
    }

    cor2 = remover.style.color; // <-- AGORA SEM ERRO

    if (cor2 === "blue") {
        contagem2 = 1;
    }
    else if (cor2 === "green") {
        contagem2 = 2;
    }
    else if (cor2 === "purple") {
        contagem2 = 3;
    }

    remover.remove();
}


