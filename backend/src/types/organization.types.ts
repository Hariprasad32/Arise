import { Types } from "mongoose";
import type { Organization_status } from "../common/constants/organization-status.js";
import type { OnboardingStep } from "../common/constants/onboarding-step.js";


export interface IOrgSettings {
    discussionBoardEnabled : unknown;
    cohortChatEnabled : unknown;
    branding : unknown;
    assessmentDefaults : unknown;
    integrityDefaults : unknown;
    emailNotifications : unknown;
}



export interface IOrganization {
    _id : Types.ObjectId;
    name:string;
    slug:string;
    orgType?:string;
    industry?:string;
    description?:string;
    size?:string;
    website?:string;
    supportEmail?:string;
    billingEmail?:string;
    phone?:string;
    state?:string;
    city?:string;
    logoUrl?:string;
    status:Organization_status;
    onboardingStep :OnboardingStep;
    selectedPlanId? :Types.ObjectId;
    proficiencyScale:unknown[];
    settings:IOrgSettings;
    createdAt:Date;
}
