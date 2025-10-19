function saoAmigos(a, b) {
    if (somaDivisores(a) === b && somaDivisores(b) === a) {
        return true; // são amigos
    } else {
        return false; // não são amigos
    }
}



function somaDiversores(num){
  let soma = 0;
  for(let i=1;i<num;i++){
    if(num%i===0){
      soma+=i;
    }
  } 
  return soma;
}

console.log(somaDivisores(220)); // deve mostrar 284
console.log(somaDivisores(284)); // deve mostrar 220


