
export const candidateNavLinks = [
    { href: "/home", labelKey: "home", exact: true },
    { href: "/social", labelKey: "social", exact: true },
    { href: "/jobs", labelKey: "findJobs", exact: true },
    {
        href: "/my-jobs/applications",
        labelKey: "myJobs",
        exact: false,
        matchPath: "/my-jobs"
    },
    { href: "/messages", labelKey: "messages", exact: true },
]

export const companyNavLinks = [
    { href: "/home", labelKey: "home", exact: true },
    { href: "/social", labelKey: "social", exact: true },
    { href: "/my-vacancies", labelKey: "myVacancies", exact: true },
    { href: "/messages", labelKey: "messages", exact: true },
]