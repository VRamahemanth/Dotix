import axios from "axios";

export const triggerWebhook = async (job: any) => {
  try {
    const url = process.env.WEBHOOK_URL!;
    await axios.post(url, {
      jobId: job.id,
      taskName: job.taskName,
      priority: job.priority,
      payload: job.payload,
      completedAt: new Date(),
    });
    console.log("Webhook triggered");
  } catch (err) {
    console.error("Webhook error:", err);
  }
};
