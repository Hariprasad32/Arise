import { Types } from "mongoose";
import { OrganizationRole } from "../../../common/constants/roles.js";
import { UserStatus } from "../../../common/constants/user-status.js";




export interface IUser {
    _id:Types.ObjectId;
    orgId:Types.ObjectId; 
    role:OrganizationRole;
    name:string;
    email:string;
    phone:string;
    passwordHash:string;
    avatarUrl:string;
    status:UserStatus;
    notificationPrefs:Record<string,unknown>;
    emailVerifiedAt:Date | null;
    termsAcceptedAt:Date | null;
    lastActiveAt:Date | null;
    createdAt:Date;
}