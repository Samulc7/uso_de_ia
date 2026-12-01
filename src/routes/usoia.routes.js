const express = require('express');
const router = express.Router();
const UsoiaController = require('../controllers/usoia.controller');

router.get('/', UsoiaController.getAll);
router.get('/:id', UsoiaController.getById);
router.post('/', UsoiaController.create);
router.put('/:id', UsoiaController.update);
router.delete('/:id', UsoiaController.delete);

module.exports = router;
