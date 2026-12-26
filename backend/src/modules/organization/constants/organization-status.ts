export const ORGANIZATION_STATUS = {
    PENDING:"pending",
    ACTIVE : "active",
    SUSPENDED : "suspended",
    DEPROVISIONED : "deprovisioned"
} as const 

export type Organization_status =  typeof ORGANIZATION_STATUS[keyof typeof ORGANIZATION_STATUS]