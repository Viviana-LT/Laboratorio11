let edad = parseInt(prompt("Ingrese su edad: "));
let etapa="";
if(edad<12){
    etapa="niño";
}else if(edad<=17){
    etapa="adolescente";
}else if(edad<=59){
    etapa="adulto";
}else{
    etapa="adulto mayor";
}
alert("Usted es un "+etapa);
