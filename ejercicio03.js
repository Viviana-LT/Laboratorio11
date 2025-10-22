
let i=0;
let suma=0;

while(i<5){
    let n=parseFloat(prompt("Ingrese la nota "+(i+1)+": "));
    if(n<0 || n>20){
        alert("La nota no es valida. Intente de nuevo");
        continue;
    }
    suma+=n;
    i++;
}
let prom=suma/5;
alert("El promedio es: "+prom);
