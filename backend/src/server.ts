import app from "./app.js";
import { connectDatabase } from "./config/db.js";
import http from "node:http" ;
import { env } from "./config/env.js" ;



const server = http.createServer(app) ;



const startServer = async (): Promise<void> => {
        try {
             await connectDatabase() ;

             server.listen(env.PORT,()=>{
                console.log(`backend is running on port ${env.PORT}`)
             }) ;

        }catch(error) {
            console.error('failed to start server : ',error) ;
            process.exit(1) ;
        }
}


startServer() ;