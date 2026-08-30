interface EmailData {
  name: string;
  jobTitle: string;
  email: string;
}

const LOGO = "https://res.cloudinary.com/dtox39f5c/image/upload/v1783114333/logo_oulat3.jpg";
const HEADER = `background:linear-gradient(135deg,#8B0000 0%,#B22222 100%)`;
const YEAR = new Date().getFullYear();

const footer = `
  <tr><td style="background-color:#ffffff;padding:0 40px;"><div style="height:1px;background-color:#e5e7eb;"></div></td></tr>
  <tr>
    <td style="background-color:#ffffff;border-radius:0 0 12px 12px;padding:24px 40px;text-align:center;">
      <p style="margin:0 0 4px;font-size:13px;color:#9ca3af;line-height:1.6;">You received this because you applied for a role at JEEsociety.</p>
      <p style="margin:0;font-size:13px;color:#9ca3af;">© ${YEAR} JEEsociety · Mumbai, Maharashtra · <a href="https://jeesociety.com" style="color:#8B0000;text-decoration:none;">jeesociety.com</a></p>
    </td>
  </tr>`;

const header = `
  <tr>
    <td style="${HEADER};border-radius:12px 12px 0 0;padding:36px 40px;text-align:center;">
      <img src="${LOGO}" alt="JEEsociety" width="80" height="80" style="display:block;margin:0 auto 16px;border-radius:16px;border:0;" />
      <p style="margin:0;font-size:12px;font-weight:500;color:rgba(255,255,255,0.6);letter-spacing:1px;text-transform:uppercase;">Careers</p>
    </td>
  </tr>`;

function wrap(inner: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
</head>
<body style="margin:0;padding:0;background-color:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#f3f4f6;padding:40px 16px;">
    <tr><td align="center">
      <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="max-width:580px;">
        ${header}
        ${inner}
        ${footer}
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export function applicationReceivedHtml(data: EmailData): string {
  return wrap(`
    <tr>
      <td style="background-color:#ffffff;padding:44px 40px 36px;">
        <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:#8B0000;text-transform:uppercase;letter-spacing:1.5px;">Application Received</p>
        <h1 style="margin:0 0 20px;font-size:26px;font-weight:800;color:#111111;line-height:1.25;">Thanks for applying, ${data.name}!</h1>
        <p style="margin:0 0 16px;font-size:15px;color:#4b5563;line-height:1.75;">Your application for the <strong style="color:#111111;">${data.jobTitle}</strong> role has been received. We're glad you're interested in joining the JEEsociety team.</p>
        <p style="margin:0 0 32px;font-size:15px;color:#4b5563;line-height:1.75;">Our team personally reviews every application. If your profile matches what we're looking for, we'll reach out within <strong style="color:#111111;">5–7 business days</strong> to take things forward.</p>
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#fef2f2;border-radius:10px;margin-bottom:32px;">
          <tr><td style="padding:24px 28px;">
            <p style="margin:0 0 14px;font-size:12px;font-weight:700;color:#8B0000;text-transform:uppercase;letter-spacing:1px;">What happens next</p>
            <p style="margin:0 0 8px;font-size:14px;color:#374151;line-height:1.5;"><span style="display:inline-block;width:20px;height:20px;background-color:#8B0000;border-radius:50%;text-align:center;font-size:11px;font-weight:700;color:#ffffff;line-height:20px;margin-right:10px;">1</span>Our team reviews your profile &amp; application</p>
            <p style="margin:0 0 8px;font-size:14px;color:#374151;line-height:1.5;"><span style="display:inline-block;width:20px;height:20px;background-color:#8B0000;border-radius:50%;text-align:center;font-size:11px;font-weight:700;color:#ffffff;line-height:20px;margin-right:10px;">2</span>Shortlisted candidates are contacted directly</p>
            <p style="margin:0;font-size:14px;color:#374151;line-height:1.5;"><span style="display:inline-block;width:20px;height:20px;background-color:#8B0000;border-radius:50%;text-align:center;font-size:11px;font-weight:700;color:#ffffff;line-height:20px;margin-right:10px;">3</span>1–2 interview rounds, then a final decision</p>
          </td></tr>
        </table>
        <p style="margin:0;font-size:15px;color:#4b5563;line-height:1.75;">In the meantime, learn more about what we're building at <a href="https://jeesociety.com" style="color:#8B0000;text-decoration:none;font-weight:600;">jeesociety.com</a>.</p>
      </td>
    </tr>`);
}

export function applicationAcceptedHtml(data: EmailData): string {
  return wrap(`
    <tr>
      <td style="background-color:#C8910A;padding:16px 40px;text-align:center;">
        <p style="margin:0;font-size:13px;font-weight:700;color:#ffffff;letter-spacing:1.5px;text-transform:uppercase;">&#127881; Congratulations — You've been selected</p>
      </td>
    </tr>
    <tr>
      <td style="background-color:#ffffff;padding:44px 40px 36px;">
        <h1 style="margin:0 0 20px;font-size:26px;font-weight:800;color:#111111;line-height:1.25;">Welcome aboard, ${data.name}!</h1>
        <p style="margin:0 0 16px;font-size:15px;color:#4b5563;line-height:1.75;">We're thrilled to let you know that your application for the <strong style="color:#111111;">${data.jobTitle}</strong> position at JEEsociety has been <strong style="color:#8B0000;">accepted</strong>.</p>
        <p style="margin:0 0 32px;font-size:15px;color:#4b5563;line-height:1.75;">Out of everyone who applied, you stood out — and we genuinely can't wait to have you on the team. Someone from our side will reach out to you shortly with the next steps and onboarding details.</p>
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#fef2f2;border-left:4px solid #8B0000;border-radius:0 10px 10px 0;margin-bottom:32px;">
          <tr><td style="padding:24px 28px;">
            <p style="margin:0 0 12px;font-size:12px;font-weight:700;color:#8B0000;text-transform:uppercase;letter-spacing:1px;">What to expect next</p>
            <p style="margin:0 0 8px;font-size:14px;color:#374151;line-height:1.65;">&#8594; &nbsp;A team member will contact you within <strong>48 hours</strong></p>
            <p style="margin:0 0 8px;font-size:14px;color:#374151;line-height:1.65;">&#8594; &nbsp;We'll share onboarding details and get you set up</p>
            <p style="margin:0;font-size:14px;color:#374151;line-height:1.65;">&#8594; &nbsp;You'll meet the rest of the team soon</p>
          </td></tr>
        </table>
        <p style="margin:0 0 16px;font-size:15px;color:#4b5563;line-height:1.75;">JEEsociety is built by IITians who care deeply about making quality JEE mentorship accessible to every serious aspirant. You're now part of that mission.</p>
        <p style="margin:0;font-size:15px;color:#4b5563;line-height:1.75;">See you on the other side. &#128640;</p>
      </td>
    </tr>`);
}

export function applicationRejectedHtml(data: EmailData): string {
  return wrap(`
    <tr>
      <td style="background-color:#ffffff;padding:44px 40px 36px;">
        <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:1.5px;">Application Update</p>
        <h1 style="margin:0 0 20px;font-size:26px;font-weight:800;color:#111111;line-height:1.25;">Hi ${data.name}, a quick update on your application</h1>
        <p style="margin:0 0 16px;font-size:15px;color:#4b5563;line-height:1.75;">Thank you for taking the time to apply for the <strong style="color:#111111;">${data.jobTitle}</strong> position at JEEsociety. We genuinely appreciate your interest and the effort you put into your application.</p>
        <p style="margin:0 0 32px;font-size:15px;color:#4b5563;line-height:1.75;">After careful consideration, we've decided to move forward with other candidates whose profiles more closely matched our current requirements. This was not an easy decision — the competition was strong.</p>
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#f9fafb;border-radius:10px;margin-bottom:32px;">
          <tr><td style="padding:24px 28px;">
            <p style="margin:0 0 10px;font-size:14px;font-weight:700;color:#111111;">This isn't the end of the road.</p>
            <p style="margin:0;font-size:14px;color:#4b5563;line-height:1.7;">We grow fast and open new roles often. We encourage you to keep an eye on our careers page and apply again in the future — your skills could be exactly what we're looking for next time.</p>
          </td></tr>
        </table>
        <p style="margin:0 0 16px;font-size:15px;color:#4b5563;line-height:1.75;">We wish you all the best in your journey ahead, and we hope our paths cross again.</p>
        <p style="margin:0;font-size:15px;color:#4b5563;line-height:1.75;">Explore open roles anytime at <a href="https://jeesociety.com" style="color:#8B0000;text-decoration:none;font-weight:600;">jeesociety.com</a>.</p>
      </td>
    </tr>`);
}
