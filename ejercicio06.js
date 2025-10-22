let num=parseInt(prompt("Ingrese el número del que desea saber su tabla de multilicar: "));
let tabla="";
for(let i=1;i<=12;i++){
    tabla+=(num+" x "+i+" = "+(num*i)+"\n");
}
alert(tabla);