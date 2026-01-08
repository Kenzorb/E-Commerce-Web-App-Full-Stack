import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    cartData: { type: Object, default: {} },
}, {minimize: false})   // minimize false property allows the cartData to be available as mongoose neglects the empty objects in general

const userModel = mongoose.models.user || mongoose.model('user', userSchema)

export default userModel