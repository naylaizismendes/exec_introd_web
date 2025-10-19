function validarCPF(cpf) {
  // 1️⃣ Remove pontos e traço
  cpf = cpf.replace(/\D/g, "");

  // 2️⃣ Verifica se tem 11 dígitos
  if (cpf.length !== 11) {
    console.log("CPF inválido — precisa ter 11 dígitos.");
    return false;
  }

  // 3️⃣ Separa os 9 primeiros e os 2 últimos dígitos
  let numeros = cpf.substring(0, 9).split("").map(Number);
  let digitos = cpf.substring(9).split("").map(Number);

  // 4️⃣ Calcula o primeiro dígito verificador (DV1)
  let soma1 = 0;
  let peso = 10;

  for (let i = 0; i < numeros.length; i++) {
    soma1 += numeros[i] * peso;
    peso--;
  }

  let resto1 = 11 - (soma1 % 11);
  let dv1 = resto1 >= 10 ? 0 : resto1;

  console.log("Soma 1:", soma1);
  console.log("Resto 1:", resto1);
  console.log("Dígito verificador calculado:", dv1);
  console.log("Dígito verificador real:", digitos[0]);

  // Confere se bate com o primeiro dígito real
  if (dv1 !== digitos[0]) {
    console.log("CPF inválido — 1º dígito incorreto.");
    return false;
  }

  console.log("1º dígito verificador está correto!");
}

validarCPF("546.471.429-49");
