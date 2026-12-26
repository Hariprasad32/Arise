import dotenv from 'dotenv' ;
dotenv.config();



const PORT =Number(process.env.PORT??5000) ;

const MONGODB_URI = process.env.MONGODB_URI ; 

if(!Number.isInteger(PORT)) {
    throw new Error("Invalid port number") ;
}
if(!MONGODB_URI) {
    throw new Error("MONOGODB_URI is not defined in the environment variables. ");
}


export const env = {
    PORT,
    MONGODB_URI
}