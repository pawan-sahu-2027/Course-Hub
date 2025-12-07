import jwt from 'jsonwebtoken';


const isAuthenticated = async (req, res , next) => {
    try {  

         const token = req.cookies.token;

         if (!token) {
            return res.status(401).json({
                success:false,
                message:"Not authorized , please login"
            });
         }
         const decoded = jwt.verify(token, process.env.SECRET_KEY);
        //    if (!decoded) {
        //      return res.status(401).json({
        //         success:false,
        //         message:"invalid token "
        //     });
        // }

            req.id = decoded.userId;
             next();  //   this help in callint the next function first isAuthenticated get execute then nest function get execute
        
     }
    catch (error) {
        console.log(error);
    }

}

export default isAuthenticated;