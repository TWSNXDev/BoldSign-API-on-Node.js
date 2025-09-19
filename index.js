import pkg from "boldsign";
const { TemplateApi, Role, SendForSignFromTemplateForm, ExistingFormField } = pkg;
import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
const app = express();

const PORT = 4000

const templateApi = new TemplateApi();
templateApi.setApiKey(process.env.BOLDSIGN_API_KEY);
templateApi.basePath = "https://api-eu.boldsign.com";

app.post("/test", async (req, res) => {
    // Create form fields
    const stateFormField = new ExistingFormField();
    stateFormField.id = "State";
    stateFormField.value = "North Carolina";

    const countryFormField = new ExistingFormField();
    countryFormField.id = "Country";
    countryFormField.value = "United States";

    // Create role
    const role = new Role();
    role.roleIndex = 1;
    role.signerName = "test user";
    role.signerEmail = "test@test.com";
    role.existingFormFields = [stateFormField, countryFormField];

    // Template ID
    const templateId = process.env.BOLDSIGN_TEMPLATE_ID;

    // Send for sign
    const sendForSignFromTemplate = new SendForSignFromTemplateForm();
    sendForSignFromTemplate.roles = [role];

    try {
        const documentCreated = await templateApi.sendUsingTemplate(templateId, sendForSignFromTemplate);
        res.json({ data: documentCreated });
    } catch (err) {
        res.status(500).json({ error: err.message || err });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
