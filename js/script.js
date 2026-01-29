function verificar(){
    const valor = document.getElementById('ternario').value;

    (valor === "1")? alert("O número digitado é 1"):alert("O número digitado é 2");
}
function ternario2(){
    const valor = document.getElementById('ternario2').value;
    if(valor === "1"){
        alert("O número digitado é 1");
    }
    else{
        alert("O número digitado é 2");
    }
}
function pesquisar(){
    const nome = document.getElementById('nome').value;
    const img = document.getElementById('imagem');

    if(nome ==="digimon" || nome === "Digimon"){
        img.setAttribute('src', 'img/digimon.png');
    }
    else if(nome === "dragon ball" || nome === "Dragon Ball" ||nome==="Dragon ball" ){
        img.setAttribute('src', 'img/dragonballgt.png');
    }
    else if( nome=== "google"){
        window.location.href = "https://www.google.com.br"
    }
    else{
        img.setAttribute('src', 'img/duvida.png');
    }
}