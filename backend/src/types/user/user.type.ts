export type UserRole = "candidate" | "company" | "admin";

export type UserPayload = {
    id: number,
    role: UserRole
}

