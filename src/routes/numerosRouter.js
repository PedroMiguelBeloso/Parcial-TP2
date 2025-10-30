
const express = require('express');
const controller = require('../controllers/numerosController');
const router = express.Router();

router.post('/entrada', controller.postEntrada);
router.get('/entrada', controller.getEntrada);
router.get('/promedio', controller.getPromedio);
router.get('/minmax', controller.getMinMax);
router.get('/cantidad', controller.getCantidad);

module.exports = router;
