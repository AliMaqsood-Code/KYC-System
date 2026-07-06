const clientRegistrationEmailTemplate = ({ full_name, email, password }) => {
    const portalUrl = process.env.CLIENT_PORTAL_URL || '#';

    return `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0; padding:0; background-color:#EEF1F6; font-family:'DM Sans', Arial, sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#EEF1F6; padding:40px 0;">
    <tr>
      <td align="center">
        <table role="presentation" width="520" cellpadding="0" cellspacing="0" style="background-color:#FFFFFF; border-radius:12px; overflow:hidden; box-shadow:0 2px 10px rgba(6,34,82,0.08);">

          <!-- Hero -->
          <tr>
            <td style="background-color:#062252; padding:44px 40px; text-align:center;">
              <span style="color:#FFFFFF; font-size:20px; font-weight:700; letter-spacing:0.3px; font-family:'DM Sans', Arial, sans-serif;">
                VaultX Global
              </span>
              <h1 style="margin:18px 0 0 0; color:#FFFFFF; font-size:24px; font-weight:700; font-family:'DM Sans', Arial, sans-serif;">
                Welcome to Your Client Portal
              </h1>
              <p style="margin:10px 0 0 0; color:#9FB0D1; font-size:14px; font-family:'DM Sans', Arial, sans-serif;">
                A secure space to manage your verification, start to finish.
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <p style="margin:0 0 24px 0; font-size:15px; color:#373E48; font-family:'DM Sans', Arial, sans-serif; line-height:1.6;">
                Hi ${full_name}, your account is ready. Below are your login details — you'll be asked to set a new password the first time you sign in.
              </p>

              <!-- Details card -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F4F6FA; border-radius:8px; margin-bottom:20px;">
                <tr>
                  <td style="padding:20px 24px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding:8px 0; font-size:13px; color:#8891A0; font-family:'DM Sans', Arial, sans-serif; width:80px;">Email</td>
                        <td style="padding:8px 0; font-size:14px; color:#0363DC; font-family:'JetBrains Mono', Consolas, monospace; font-weight:600;">${email}</td>
                      </tr>
                      <tr>
                        <td style="padding:8px 0; font-size:13px; color:#8891A0; font-family:'DM Sans', Arial, sans-serif;">Password</td>
                        <td style="padding:8px 0; font-size:14px; color:#DC2626; font-family:'JetBrains Mono', Consolas, monospace; font-weight:600; letter-spacing:0.5px;">${password}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- CTA button -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:32px;">
                <tr>
                  <td align="center">
                    <a href="${portalUrl}" style="display:inline-block; background-color:#0363DC; color:#FFFFFF; text-decoration:none; font-size:14px; font-weight:600; font-family:'DM Sans', Arial, sans-serif; padding:14px 32px; border-radius:8px;">
                      Log In to Your Portal
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Feature strip -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #E5E8EF; padding-top:24px;">
                <tr>
                  <td width="33%" align="center" style="padding:16px 8px; font-family:'DM Sans', Arial, sans-serif;">
                    <div style="font-size:13px; color:#062252; font-weight:600;">Upload Documents</div>
                    <div style="font-size:12px; color:#8891A0; margin-top:4px; line-height:1.5;">Submit your files securely, anytime.</div>
                  </td>
                  <td width="33%" align="center" style="padding:16px 8px; font-family:'DM Sans', Arial, sans-serif; border-left:1px solid #E5E8EF; border-right:1px solid #E5E8EF;">
                    <div style="font-size:13px; color:#062252; font-weight:600;">Track Status</div>
                    <div style="font-size:12px; color:#8891A0; margin-top:4px; line-height:1.5;">Follow your verification in real time.</div>
                  </td>
                  <td width="33%" align="center" style="padding:16px 8px; font-family:'DM Sans', Arial, sans-serif;">
                    <div style="font-size:13px; color:#062252; font-weight:600;">Stay Secure</div>
                    <div style="font-size:12px; color:#8891A0; margin-top:4px; line-height:1.5;">Your data is encrypted end to end.</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#F4F6FA; padding:20px 40px; text-align:center;">
              <span style="font-size:11px; color:#8891A0; font-family:'DM Sans', Arial, sans-serif;">
                &copy; ${new Date().getFullYear()} VaultX Global. All rights reserved.
              </span>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;
};

module.exports = clientRegistrationEmailTemplate;