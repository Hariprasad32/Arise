export const ONBOARDING_STEP ={
    PROFILE:"profile",
    PLAN:"plan",
    FINALIZE:"finalize",
    DONE:"done"
} as const

export type OnboardingStep = typeof ONBOARDING_STEP[keyof typeof ONBOARDING_STEP]