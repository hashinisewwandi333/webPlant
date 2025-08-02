import jwt from 'jsonwebtoken'

const adminAuth=async(req, res, next)=> {
    try {
        let { token, authorization } = req.headers;
        if (!(token||authorization)) {
            return res.json({ success: false, message: "not Authorized Login Again" });

        }
        if(authorization){
            token = authorization.split(" ")[1]
            console.log("Token",token);
        }

        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
            return res.json({ success: false, message: "not Authorized Login Again" });

        }
        console.log("token decoded:", token_decode);
        
        next();
    } catch (error) {
        console.log(error)
        return res.json({success:false,message:error.mess})
    }
}
export default adminAuth;
