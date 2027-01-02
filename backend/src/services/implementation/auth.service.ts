import bcrypt from "bcryptjs";
import { OrganizationRepository } from "../../repositories/implementation/organization.repository.js";
import { UserRepository } from "../../repositories/implementation/user.repository.js";
import { ORGANIZATION_ROLE } from "../../common/constants/roles.js";
import { USER_STATUS } from "../../common/constants/user-status.js";
import { Types } from "mongoose";
import { generateAccessToken, generateRefreshToken, verfiyRefreshToken } from "../../common/utils/jwt.service.js";
import { createHash } from "node:crypto";
import { AuthTokenRepository } from "../../repositories/implementation/auth-token.repository.js";
import jwt from "jsonwebtoken"






export interface RegisterOrganizationInput {
    organizationName:string;
    organizationSlug:string;
    adminName:string;
    adminMail:string;
    password:string;
    termsAccepted:boolean;
}

export interface Logininput {
    orgId:string,
    email:string,
    password:string
}


export class AuthService {
    private readonly userRepository = new UserRepository();
    private readonly organizationRepository = new OrganizationRepository();
    private readonly authTokenRepository = new AuthTokenRepository()




    async registerOrganization(input:RegisterOrganizationInput) {
        const slug = input.organizationSlug.toLocaleLowerCase().trim()
        const email = input.adminMail.toLowerCase().trim();

        const existingOrganization = await this.organizationRepository.findBySlug(slug) ;

        if(existingOrganization) {
            throw new Error("Organization slug already exists.");
        }

        const passwordHash = await bcrypt.hash(input.password,12) ;


        const organization = await this.organizationRepository.create({name:input.organizationName.trim(),slug})


        try {
            const user = await this.userRepository.create({
                orgId:organization._id,
                role:ORGANIZATION_ROLE.ORG_ADMIN,
                name:input.adminName.trim(),
                email:input.adminMail.trim(),
                passwordHash,
                status:USER_STATUS.INVITED,
                notificationPrefs:{},
                emailVerifiedAt:null,
                termsAcceptedAt:input.termsAccepted ? new Date():null,
                lastActiveAt:null
            })


            return {
                organization,
                user
            }
        } catch (error) {
            await this.organizationRepository.markAsDeprovisioned(organization._id) ;
            throw error
        }
    }



    async login(input:Logininput) {
        if(!Types.ObjectId.isValid(input.orgId)) {
            throw new Error("invalid Organaization id")
        }

        const orgId = new Types.ObjectId(input.orgId) ;
        const email = input.email.toLowerCase().trim() ;

        const user = await this.userRepository.findByEmail(orgId,email);

        if(!user) {
            throw new Error("Invalide email or password");
        }

        if(user.status === USER_STATUS.DEACTIVATED || user.status === USER_STATUS.ARCHIVED) {
            throw new Error("Your account is not available") ;
        }

        const passwordIsValid = await bcrypt.compare(input.password,user.passwordHash) ;

        if(!passwordIsValid) {
            throw new Error("invalid email or password") ;
        }


        const payload = {
            userId:user._id.toString(),
            orgId:user.orgId.toString(),
            role:user.role
        }


        const accessToken = generateAccessToken(payload);
        const refreshToken = generateRefreshToken(payload) ;


        return {
            accessToken,
            refreshToken,
            user:{
                id:user._id,
                orgId:user.orgId,
                name:user.name,
                email:user.email,
                role:user.role,
                status:user.status
            }
        }
    }


    async refreshSession(refreshToken:string) {
        const tokenHash =createHash('sha256').update(refreshToken).digest("hex") ;

        const payload = verfiyRefreshToken(refreshToken) ;

        if(!Types.ObjectId.isValid(payload.userId)) {
            throw new Error("invalid refresh token") ;
        }

        const userId = new Types.ObjectId(payload.userId) ;

        const storedToken = await this.authTokenRepository.findValidRefreshToken(userId,tokenHash) ;

        if(!storedToken) {
            throw new Error("Refresh token is invalid or expired");
        }

        await this.authTokenRepository.consumeValidRefreshToken(userId,tokenHash) ;


        const newPayload = {
            userId:payload.userId,
            orgId:payload.orgId,
            role:payload.role
        }

        const newAccessToken = generateAccessToken(newPayload) ;
        const newRefreshToken = generateRefreshToken(newPayload) ;


        const decodedToken = jwt.decode (newRefreshToken) ;

        if(!decodedToken || typeof decodedToken === "string" || typeof decodedToken.exp !== "number"){
            throw new Error("unable to determine refresh token expiry")
        }

        const newTokenHash = createHash("sha256").update(newRefreshToken).digest("hex") ;


        await this.authTokenRepository.create({
            userId,
            type:"refresh",
            tokenHash:newTokenHash,
            expiresAt:new Date(decodedToken.exp),
            usedAt:null
        })

        return {
            accessToken:newAccessToken,
            refreshToken:newRefreshToken
        }
    }
 


}