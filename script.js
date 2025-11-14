let campo = document.getElementById("campoTexto");
let botao = document.getElementById("botaoAdd");
let area = document.getElementById("areaItens");



botao.addEventListener("click", function () {

let texto = campo.value;

    
if (texto === "") {
alert("Digite algo antes!");
return;
}

    
let novoP = document.createElement("p");

   
novoP.textContent = texto;

    
area.appendChild(novoP);



    
botao.style.backgroundColor = "lightblue";
campo.value = "";
});
