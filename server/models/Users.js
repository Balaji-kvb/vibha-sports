import mongoose from "mongoose";


const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        unique:true,
        required:true,
        lowercase:true
    },
    role: {
        type: String,
        enum: ['user', 'admin'], // Adjust roles as needed
        default: 'user',
      },
      phone: {
        type: String,
    },
   
},{timestamps: true}
)

const User = mongoose.model('User', userSchema);
export default User;






