const fs = require('fs').promises;
const path = require('path');
const filePath = path.join(__dirname, '..', 'data', 'numeros.json');


class NumerosFileDao{

  /* Leer archivo devuelve el archivo leido o [] */
  async _leerArchivo(){
    try{
      const data = await fs.readFile(filePath,'utf8');
      return JSON.parse(data || '[]');
    }catch(err){
      if(err.code === 'ENOENT') return [];
      throw err;
    }
  }


  async _escribirArchivo(data) {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
  }

  /* Guardar numero. */
  async guardarNumero(num) {
    const lista = await this._leerArchivo();
    /* Agregamos el numero en lista con .push */
    lista.push(num);
    await this._escribirArchivo(lista);
  }

  /* Obtener todo. */
  async getTodos() {
    return this._leerArchivo();
  }

  /* Obtener cantidad de nros. */
  async getCantidad() {
    const lista = await this._leerArchivo();
    return lista.length;
  }

  /* Obtener promedio */
  async getPromedio() {
    const lista = await this._leerArchivo();
    if (lista.length === 0) return 0;
    const suma = lista.reduce((acc, n) => acc + n.valor, 0);
    return suma / this.getCantidad;
  }

  async getMinMax() {
    const lista = await this._leerArchivo();
    if (lista.length === 0) return { min: null, max: null };
    const valores = lista.map(n => n.valor);
    return { min: Math.min(...valores), max: Math.max(...valores) };
  }

}
module.exports = new NumerosFileDAO();