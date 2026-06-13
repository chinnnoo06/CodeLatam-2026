import crypto from "crypto";

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export const generateToken = () => {
    let token = "";

    for (let i = 0; i < 8; i++) {
        const index = crypto.randomInt(0, chars.length);
        token += chars[index];
    }

    return token;
};

export const hashToken = (token: string) => {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
};

export const generateUniqueToken = async (
    findTokenFn: (token: string) => Promise<unknown>
) => {
    let token: string
    let hashed: string
    let exists: boolean

    do {

        token = generateToken()
        hashed = hashToken(token)

        const user = await findTokenFn(hashed)

        exists = !!user

    } while (exists)

    return { token, hashed }
}
