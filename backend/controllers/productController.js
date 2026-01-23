import { v2 as cloudinary } from "cloudinary"
import productModel from "../models/productModel.js"

// function for add product
const addProduct = async(request, response) => {
    try {
        const { name, description, price, category, subCategory, sizes, bestSeller } = request.body

        const image1 = request.files.image1 && request.files.image1[0]
        const image2 = request.files.image2 && request.files.image2[0]
        const image3 = request.files.image3 && request.files.image3[0]
        const image4 = request.files.image4 && request.files.image4[0]

        const images = [image1, image2, image3, image4].filter((item) => item !== undefined)

        // upload images to cloudinary storage
        let imagesURL = await Promise.all(
            images.map(async(item) => {
                let result = await cloudinary.uploader.upload(item.path, {resource_type: 'image'})
                return result.secure_url
            })
        )

        //console.log(name, description, price, category, subCategory, sizes, bestSeller)
        //console.log(imagesURL)

        // upload metadata to mongoDB
        const productData = {
            name,
            description,
            price: Number(price),
            category,
            subCategory,
            bestSeller: bestSeller === "true" ? true : false,
            sizes: JSON.parse(sizes),
            image: imagesURL,
            date: Date.now()
        }

        console.log(productData)

        const product = new productModel(productData)
        await product.save()

        response.json({success: true, message: "Product Added"})
    }
    catch(error){
        console.log(error)
        response.json({success: false, message: error.message})
    }
}

// function for list product
const listProducts = async(request, response) => {
    try{
        const products = await productModel.find({})
        response.json({success: true, products})
    }
    catch(error){
        console.log(error)
        response.json({success: false, message: error.message})
    }
}

// function for removing product
const removeProducts = async(request, response) => {
    try{
        await productModel.findByIdAndDelete(request.body.id)
        response.json({success: true, message: "Product Removed"})
    }
    catch(error){
        console.log(error)
        response.json({success: false, message: error.message})
    }
}

// function for single product info
const singleProduct = async(request, response) => {
    try{
        const { productId } = request.body
        const product = await productModel.findById(productId)
        response.json({success: true, product})
    }
    catch(error){
        console.log(error)
        response.json({success: false, message: error.message})
    }
}

export { addProduct, listProducts, removeProducts, singleProduct }