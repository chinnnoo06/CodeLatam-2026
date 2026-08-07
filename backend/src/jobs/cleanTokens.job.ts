import cron from "node-cron";
import User from "../models/user/User";
import { Op } from "sequelize";

export const startCleanExpiredTokensJob = () => {
    cron.schedule(
        "*/10 * * * *",
        async () => {
            try {

                const now = new Date();

                const result = await User.update(
                    {
                        verificationToken: null,
                        verificationTokenExpiresAt: null,

                        resetPasswordToken: null,
                        resetPasswordTokenExpiresAt: null,

                        newEmail: null,
                        newEmailToken: null,
                        newEmailTokenExpiresAt: null
                    },
                    {
                        where: {
                            [Op.or]: [

                                {
                                    verificationTokenExpiresAt: {
                                        [Op.lt]: now
                                    }
                                },

                                {
                                    resetPasswordTokenExpiresAt: {
                                        [Op.lt]: now
                                    }
                                },

                                {
                                    newEmailTokenExpiresAt: {
                                        [Op.lt]: now
                                    }
                                }

                            ]
                        }
                    }
                );

                console.log("Expired tokens cleaned:", result[0]);

            } catch (error) {
                console.error("Error cleaning tokens", error);
            }
        },
        {
            timezone: "America/Mexico_City"
        }
    );
};