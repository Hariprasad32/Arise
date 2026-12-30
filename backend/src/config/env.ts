import dotenv from 'dotenv' ;
dotenv.config();



const PORT =Number(process.env.PORT??5000) ;
const MONGODB_URI = process.env.MONGODB_URI ; 

if(!Number.isInteger(PORT)) {
    throw new Error("Invalid port number") ;
}
if(!MONGODB_URI) {
    throw new Error("MONOGODB_URI is not defined in the environment variables. ") ;
}


export const env = {
    PORT,
    MONGODB_URI,
    JWT_ACCESS_SECRET:process.env.JWT_ACCESS_SECRET,
    JWT_REFRESH_SECRET:process.env.JWT_REFRESH_SECRET,
    JWT_ACCESS_EXPIRES_IN:process.env.JWT_ACCESS_EXPIRES_IN,
    JWT_REFRESH_EXPIRES_IN:process.env.JWT_REFRESH_EXPIRES_IN
}