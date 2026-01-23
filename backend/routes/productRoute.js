import express from 'express'
import { addProduct, listProducts, removeProducts, singleProduct } from '../controllers/productController.js'

const productRouter = express.Router()

productRouter.post('/add', addProduct)
productRouter.post('/remove', removeProducts)
productRouter.post('/single', singleProduct)
productRouter.get('/list', listProducts)

export default productRouter