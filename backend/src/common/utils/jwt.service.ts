import jwt from "jsonwebtoken";
import { env } from "../../../config/env.js";



export interface JwtPayload {
    userId:string,
    orgId:string,
    role:string
}

export const generateAccessToken = (payload:JwtPayload): string =>{
    return jwt.sign(payload,env.JWT_ACCESS_SECRET!,{
        expiresIn:env.JWT_ACCESS_EXPIRES_IN as NonNullable<jwt.SignOptions["expiresIn"]>
    })
}


export const generateRefreshToken = (payload:JwtPayload): string =>{
    return jwt.sign(payload,env.JWT_REFRESH_SECRET!,{expiresIn:env.JWT_REFRESH_EXPIRES_IN as NonNullable<jwt.SignOptions["expiresIn"]>})
}



export const verifyAccessToken = (token: string): JwtPayload =>{
    return jwt.verify(token,env.JWT_ACCESS_SECRET!) as JwtPayload
}


export const verfiyRefreshToken = (token:string): JwtPayload =>{
    return jwt.verify(token,env.JWT_REFRESH_SECRET!) as JwtPayload
}