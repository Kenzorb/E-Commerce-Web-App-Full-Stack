import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'
import cartRouter from './routes/cartRoute.js'
import orderRouter from './routes/orderRoute.js'

// App Config
const app = express()
const port = process.env.PORT || 4000

// Middlewares
app.use(express.json()) // All incoming requests will be in json format
app.use(cors()) // Can access backend from any IP. Allows cross-origin-resource-sharing
connectDB()
connectCloudinary()

// api endpoints
app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)

app.get('/', (request, response) => {
    response.send("API Working")
})

app.listen(port, () => console.log('Server started on port: ' + port))    //Starting the express server