const express = require('express')
const router = express.Router();
const Product = require('../models/product.model')
const {
getProducts,
createProduct,
getProductById,
updateProduct,
deleteProduct
} = require('../controllers/product.controller');

router.get('/', getProducts)
router.post('/', createProduct)

router.get('/:id', getProductById)

router.put('/:id', updateProduct)

router.delete('/:id', deleteProduct)

module.exports = router;