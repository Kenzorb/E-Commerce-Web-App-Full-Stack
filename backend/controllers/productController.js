import { v2 as cloudinary } from "cloudinary"

// function for add product
const addProduct = async(request, response) => {
    try {
        const { name, description, price, category, subCategory, sizes, bestSeller } = request.body

        const image1 = request.files.image1 && request.files.image1[0]
        const image2 = request.files.image2 && request.files.image2[0]
        const image3 = request.files.image3 && request.files.image3[0]
        const image4 = request.files.image4 && request.files.image4[0]

        const images = [image1, image2, image3, image4].filter((item) => item !== undefined)

        let imagesURL = await Promise.all(
            images.map(async(item) => {
                let result = await cloudinary.uploader.upload(item.path, {resource_type: 'image'})
                return result.secure_url
            })
        )

        console.log(name, description, price, category, subCategory, sizes, bestSeller)
        console.log(imagesURL)

        response.json({})
    }
    catch(error){
        console.log(error)
        response.json({success: false, message: error.message})
    }
}

// function for list product
const listProducts = async(request, response) => {
    
}

// function for removing product
const removeProducts = async(request, response) => {
    
}

// function for single product info
const singleProduct = async(request, response) => {
    
}

export { addProduct, listProducts, removeProducts, singleProduct }