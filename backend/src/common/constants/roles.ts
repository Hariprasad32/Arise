export const PLATFORM_ADMIN_ROLE = "platform_admin" as const


export type PlatformAdminRole = typeof PLATFORM_ADMIN_ROLE




export const ORGANIZATION_ROLE ={
    ORG_ADMIN : "org_admin",
    HR_MANAGER:"hr_manager",
    MANAGER : "manager",
    EMPLOYEES:"employees"
} as const


export type OrganizationRole = typeof ORGANIZATION_ROLE[keyof typeof ORGANIZATION_ROLE] 


