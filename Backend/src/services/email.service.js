import SibApiV3Sdk from "sib-api-v3-sdk";
import config from "../config/config.js";

const client = SibApiV3Sdk.ApiClient.instance;
const apiKey = client.authentications["api-key"];
apiKey.apiKey = config.BREVO_API_KEY;

const transactionalApi = new SibApiV3Sdk.TransactionalEmailsApi();

export async function sendEmail(to, subject, text = "", html = "") {
    try {
        await transactionalApi.sendTransacEmail({
            sender: {
                email: "vaishnavibondre1234@gmail.com",
                name: "Auth App"
            },
            to: [{ email: to }],
            subject,
            textContent: text || "Please view this email in an HTML supported email client.",
            htmlContent: html,
        });

        console.log("Email sent successfully");
        return { success: true };

    } catch (error) {
    console.log("Email send failed:", error.message);
    console.log("FULL ERROR:", JSON.stringify(error?.response?.body, null, 2));
    return { success: false, error: error.message };
    }
}