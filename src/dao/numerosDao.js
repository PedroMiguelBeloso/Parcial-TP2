

class NumerosDao {
  constructor() {
    this.numeros = [];
  }

  /* Para guardar numeros */
  async guardarNumero(num) {
    this.numeros.push(num);
  }

  /* Devuelvo todos los numeros */
  async getTodos() {
    return this.numeros;
  }

  /* Para obtener la cantidad de numeros */
  async getCantidad() {
    return this.numeros.length;
  }

  /* Para obtener el promedio */
  async getPromedio() {
    /* chequeo que si la cantidad de num es igual a 0, en ese caso retorno 0. */
    if (this.numeros.length === 0) return 0;
    /* Obtengo la suma de todos los numeros */
    const suma = this.numeros.reduce((acc, n) => acc + n.valor, 0);
    /* Devuelvo la suma de todos los numeros sobre la cantidad de los mismos */
    return suma / this.getCantidad;
  }

  async getMinMax() {
    /* Chequeo si la cantidad de numeros que tengo es igual a 0 de ser asi, simplemente
     devolvere null en ambos */
    if (this.numeros.length === 0) return { min: null, max: null };
    /* Utilizando map obtengo los valores minimo y maximo */
    const valores = this.numeros.map((n) => n.valor);
    /* por ultimo devuelvo el math.min y math.max que son los valores
    correspondientes. */
    return { min: Math.min(...valores), max: Math.max(...valores) };
  }
}

module.exports = new NumerosDao();

