function Cilindro(r, h) {
  this.raioBase = r;
  this.altura = h;

  // Área da base
  this.areaBase = function () {
    return Math.PI * Math.pow(this.raioBase, 2);
  };

  // Área lateral
  this.areaLateral = function () {
    return 2 * Math.PI * this.raioBase * this.altura;
  };

  // Área total
  this.areaTotal = function () {
    return 2 * this.areaBase() + this.areaLateral();
  };

  // Volume
  this.volume = function () {
    return this.areaBase() * this.altura;
  };
}

// Criando um cilindro de raio 2 e altura 5
let cilindroUm = new Cilindro(2, 5);

// Mostrando resultados
alert(
  "Raio da base: " + cilindroUm.raioBase +
  "\nAltura: " + cilindroUm.altura +
  "\nÁrea da base: " + cilindroUm.areaBase().toFixed(2) +
  "\nÁrea lateral: " + cilindroUm.areaLateral().toFixed(2) +
  "\nÁrea total: " + cilindroUm.areaTotal().toFixed(2) +
  "\nVolume: " + cilindroUm.volume().toFixed(2)
);
