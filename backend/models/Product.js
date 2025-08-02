import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name:{type:String,required:true},
  description: {type:String,required:true},
  price: {type:Number,required:true},
  category: {type:String,required:true},
  subCategory:{type:String,required:true},
  sizes: {type:[String],required:true},
  bestseller:{type:Boolean},
  images: {type:Array,required:true},
}, { timestamps: true });

export default mongoose.model('Product', productSchema);
