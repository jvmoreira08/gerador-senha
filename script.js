function gerarSenha(){

let caracteres = 
"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"

let senha = ""

for(let i = 0; i < 10; i++){

let random =
Math.floor(Math.random() * caracteres.length)

senha += caracteres[random]

}

document.getElementById("senha").innerText = senha


}