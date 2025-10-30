const service = require("../services/numeroService");

async function postEntrada(req, res, next) {
  try {
    const { numero } = req.body;
    /* Chequeo que el numero sea apto para subirlo. */
    if (typeof numero !== "number") {
      /* si no lo es tiro error. */
      return res.status(400).json({ error: "Debe enviar un número válido" });
    }

    /* llamo a service para agregar el numero. */
    const nuevo = await service.agregarNumero(numero);
    res.status(201).json(nuevo);
  } catch (err) {
    next(err);
  }
}

async function getEntrada(req, res, next) {
  try {
    /* le asigno a la const todos service obtener todos. */
    const todos = await service.obtenerTodos();
    res.json({ numeros: todos.map((n) => n.valor) });
    /* lo presento */
    /* El catch por si surge un error. */
  } catch (err) {
    next(err);
  }
}

async function getPromedio(req, res, next) {
  try {
    /* le asigno a promedio el service obtener promedio */
    const promedio = await service.obtenerPromedio();
    /* lo muestro.  */
    res.json({ promedio });
    /* El catch por si surge un error. */
  } catch (err) {
    next(err);
  }
}

async function getMinMax(req, res, next) {
  try {
    /* le asigno a result el service obtener min max */
    const result = await service.obtenerMinMax();
    /* lo muestro. */
    res.json(result);
    /* capturo error por las dudas. */
  } catch (err) {
    next(err);
  }
}

async function getCantidad(req, res, next) {
  try {
    const cantidad = await service.obtenerCantidad();
    res.json({ cantidad });
  } catch (err) {
    next(err);
  }
}

/* Exporto. */
module.exports = {
  postEntrada,
  getEntrada,
  getPromedio,
  getMinMax,
  getCantidad,
};
