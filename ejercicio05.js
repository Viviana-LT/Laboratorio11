alert("Ingrese 10 números");
let par=0;
let impar=0;
for(let i=0;i<10;i++){
    let n=parseFloat(prompt("Numero "+(i+1)+": "));
    if(n%2==0) par++;
    else impar++;
}
alert("Números pares: "+par+"\nNúmeros impares: "+impar);