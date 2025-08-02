import Product from '../models/Product.js';

// ✅ Add Product
export const addProduct = async (req, res) => {
  try {
    const { name, description, price, category, subCategory, sizes, bestseller } = req.body;

    console.log('size', sizes);

    const image1 = req.files?.image1?.[0];
    const image2 = req.files?.image2?.[0];
    const image3 = req.files?.image3?.[0];
    const image4 = req.files?.image4?.[0];

    if (!image1 || !image2 || !image3 || !image4) {
      return res.json({ success: false, message: "All 4 images are required" });
    }

    const product = new Product({
      name,
      description,
      price,
      category,
      subCategory,
      sizes: sizes.split(','), // Ex: "S,M,L"
      bestseller,
      images: [
        image1.filename,
        image2.filename,
        image3.filename,
        image4.filename
      ]
    });

    await product.save();
    res.json({ success: true, message: "Product created successfully", product });

  } catch (error) {
    console.log("Add Product",error);
    res.json({ success: false, message: error.message });
  }
};

// ✅ Remove Product
// route: POST /api/product/remove
export const removeProduct = async (req, res) => {
  try {
    const { id } = req.body;
    if (!id) return res.status(400).json({ message: "Product ID is required" });

    const deletedProduct = await Product.findByIdAndDelete(id);
    if (!deletedProduct) return res.status(404).json({ message: "Product not found" });

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Delete Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};



// ✅ Single Product
export const singleProduct = async (req, res) => {
  try {
    const { productId } = req.body; 

    if (!productId) {
      return res.json({ success: false, message: "Product ID is required" });
    }

    const product = await Product.findById(productId);
    res.json({ success: true, product });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// ✅ List Products
export const listProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({ success: true, products });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};




