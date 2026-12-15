# Email a copy to every visitor (EmailJS, free 200 emails/month)

1. Sign up at emailjs.com.
2. Email Services -> Add New Service -> connect your Gmail (or company mailbox). Copy the **Service ID**.
3. Email Templates -> Create New Template:
   - **To Email:** `{{to_email}}`
   - **Subject:** `Thank you for your feedback - {{event}}`
   - **Content:**
     ```
     Dear {{first_name}},

     Thank you for your valuable feedback at {{event}}! We sincerely appreciate your time and interest in {{brand}}.

     Here is a copy of your response:

     Company: {{company}}
     Category: {{category}}
     Rating: {{stars}} ({{rating}})
     Message: {{message}}
     Submitted: {{submitted}}

     Your feedback helps us improve and serve you better. We look forward to seeing you again.

     Warm regards,
     {{brand}}
     ```
   Save and copy the **Template ID**.
4. Account -> General -> copy your **Public Key**.
5. In `index.html` fill in:
   `emailjs:{service:'service_xxxx',template:'template_xxxx',key:'your_public_key'}`
6. Upload `index.html` to GitHub again and test with your own email.

When these three values are filled in, the old FormSubmit autoresponse is switched off automatically (so visitors do not get two emails). The company still receives its response through FormSubmit as before.
