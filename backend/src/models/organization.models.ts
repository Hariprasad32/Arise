import { model, Schema } from "mongoose";

import { ORGANIZATION_STATUS } from "../common/constants/organization-status.js";
import { ONBOARDING_STEP } from "../common/constants/onboarding-step.js";
import type { IOrganization, IOrgSettings } from "../types/organization.types.js";




const organizationSettingsSchema = new Schema<IOrgSettings>(
    {
        discussionBoardEnabled: { type: Schema.Types.Mixed },
        cohortChatEnabled: { type: Schema.Types.Mixed },
        branding: { type: Schema.Types.Mixed },
        assessmentDefaults: { type: Schema.Types.Mixed },
        integrityDefaults: { type: Schema.Types.Mixed },
        emailNotifications: { type: Schema.Types.Mixed },
    },
    { _id: false }
);




const organizationSchema = new Schema<IOrganization>(
    {
        name: { type: String, required: true, trim: true },
        slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
        orgType: String,
        industry: String,
        description: { type: String, trim: true, maxlength: 1000 },
        size: String,
        website: { type: String, trim: true },
        supportEmail: { type: String, lowercase: true, trim: true },
        billingEmail: { type: String, lowercase: true, trim: true },
        phone: { type: String, trim: true },
        state: String,
        city: String,
        logoUrl: String,
        status: {
            type: String,
            enum: Object.values(ORGANIZATION_STATUS),
            required: true,
            default: "pending",
        },
        onboardingStep: {
            type: String,
            enum: Object.values(ONBOARDING_STEP),
            required: true,
            default: "profile",
        },
        selectedPlanId: { type: Schema.Types.ObjectId, ref: "Plan" },
        proficiencyScale: { type: [Schema.Types.Mixed], default: [] },
        settings: { type: organizationSettingsSchema, default: () => ({}) },
    },
    {
        collection: "organizations",
        timestamps: { createdAt: true, updatedAt: false },
        versionKey: false,
    }
);

export const OrganizationModel = model<IOrganization>("Organization", organizationSchema);