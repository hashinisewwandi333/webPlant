import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv'; // 👈 Import dotenv
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';
import * as path from 'path';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js'

dotenv.config(); // 👈 Load .env variables

// App config
const app = express();
const port = process.env.PORT || 4000;

connectDB();
connectCloudinary();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(express.static('./uploads'));

// API endpoint
app.use('/api/user', userRouter); 
app.use('/api/product', productRouter);  // <-- Fixed this line
app.use('/api/cart/',cartRouter);
app.use('/api/order',orderRouter)


app.get('/', (req, res) => {
    res.send("API WORKING");
});

app.listen(port, () => console.log('Server started on PORT: ' + port));
