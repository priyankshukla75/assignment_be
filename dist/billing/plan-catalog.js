import { PlanTier } from '../generated/prisma/client.js';
export const PLAN_CATALOG = {
    [PlanTier.FREE]: {
        name: 'Free',
        maxWebsites: 1,
        minimumIntervalMinutes: 1440,
        aiSuggestions: false,
        priority: 0,
    },
    [PlanTier.PRO]: {
        name: 'Pro',
        maxWebsites: 10,
        minimumIntervalMinutes: 60,
        aiSuggestions: true,
        priority: 1,
    },
    [PlanTier.BUSINESS]: {
        name: 'Business',
        maxWebsites: null,
        minimumIntervalMinutes: 15,
        aiSuggestions: true,
        priority: 2,
    },
};
//# sourceMappingURL=plan-catalog.js.map