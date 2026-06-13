import Candidate from "../../models/Candidate"
import Company from "../../models/Company"
import User from "../../models/User"

export type EmailTokenData = {
    email: User['email'],
    name: Candidate['name'] | Company['name'],
    token: User['verificationToken']
}
