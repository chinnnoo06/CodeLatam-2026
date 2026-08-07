import cron from "node-cron";
import { NotificationEmailService } from "../services/social/notification/NotificationEmail.service";

export const startSendNotificationEmailsJob = () => {
    let isRunning = false

    cron.schedule(
        "*/1 * * * *",
        async () => {
            if (isRunning) return
            isRunning = true

            try {
                const processed = await NotificationEmailService.run()

                if (processed > 0) console.log(`Notification emails processed: ${processed}`)
            } catch (error) {
                console.error("Error sending notification emails", error)
            } finally {
                isRunning = false
            }
        },
        {
            timezone: "America/Mexico_City"
        }
    );
};
