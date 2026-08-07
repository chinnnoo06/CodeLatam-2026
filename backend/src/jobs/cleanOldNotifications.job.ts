import cron from "node-cron";
import { notificationRepository } from "../repositories/social/Notification.repository";
import { NOTIFICATION_RETENTION_DAYS } from "../utils/constants";

export const startCleanOldNotificationsJob = () => {
    cron.schedule(
        "0 0 * * *",
        async () => {
            try {
                // corte por días completos: medianoche de hace NOTIFICATION_RETENTION_DAYS días (ignora la hora)
                const before = new Date();
                before.setHours(0, 0, 0, 0);
                before.setDate(before.getDate() - NOTIFICATION_RETENTION_DAYS);

                const deleted = await notificationRepository.deleteOldNotifications(before);

                console.log(`Old notifications cleaned: ${deleted}`);
            } catch (error) {
                console.error("Error cleaning old notifications", error);
            }
        },
        {
            timezone: "America/Mexico_City"
        }
    );
};
