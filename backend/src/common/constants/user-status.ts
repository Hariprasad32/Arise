export const USER_STATUS = {
    INVITED :"invited",
    VERIFIED:"verified",
    ACTIVE:"active",
    DEACTIVATED:"deactivated",
    ARCHIVED:"archived"
} as const

export type UserStatus = typeof USER_STATUS[keyof typeof USER_STATUS] ; 
