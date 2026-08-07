export const candidateNavLinks = [
    { href: "/home", labelKey: "home", exact: true },
    { href: "/suggestions", labelKey: "suggestions", exact: true },
    { href: "/jobs", labelKey: "findJobs",  exact: false,  matchPath: "/jobs" },
    { href: "/my-jobs/applications", labelKey: "myJobs", exact: false, matchPath: "/my-jobs" },
    { href: "/messages", labelKey: "messages", exact: false, showUnreadBadge: true },
]

export const companyNavLinks = [
    { href: "/home", labelKey: "home", exact: true },
    { href: "/suggestions", labelKey: "suggestions", exact: true },
    { href: "/my-vacancies", labelKey: "myVacancies", exact: true },
    { href: "/messages", labelKey: "messages", exact: false, showUnreadBadge: true },
]

export const welcomeNavLinks = [
    { id: "nosotros", labelKey: "about" },
    { id: "beneficios", labelKey: "benefits" },
    { id: "comunidad", labelKey: "community" },
    { id: "empresas", labelKey: "companies" },
    { id: "logros", labelKey: "achievements" },
]