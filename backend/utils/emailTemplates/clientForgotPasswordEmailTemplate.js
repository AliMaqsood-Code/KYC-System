const clientForgotPasswordEmailTemplate = ({ full_name, email, password }) => {
    return `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0; padding:0; background-color:#F4F5F7; font-family:'DM Sans', Arial, sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F4F5F7; padding:32px 0;">
    <tr>
      <td align="center">
        <table role="presentation" width="480" cellpadding="0" cellspacing="0" style="background-color:#FFFFFF; border-radius:8px; overflow:hidden; border:1px solid #FCA5A5;">

          <!-- Red Alert Header -->
          <tr>
            <td style="background-color:#7F1D1D; padding:24px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <span style="color:#FFFFFF; font-size:20px; font-weight:700; font-family:'DM Sans', Arial, sans-serif;">
                      VaultX Global
                    </span>
                  </td>
                  <td align="right">
                    <span style="background-color:#DC2626; color:#FFFFFF; font-size:11px; font-weight:700; font-family:'DM Sans', Arial, sans-serif; padding:4px 10px; border-radius:4px; letter-spacing:1px;">
                      SECURITY ALERT
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Warning Banner -->
          <tr>
            <td style="background-color:#FEF2F2; padding:14px 32px; border-bottom:1px solid #FCA5A5;">
              <p style="margin:0; font-size:13px; color:#991B1B; font-family:'DM Sans', Arial, sans-serif; line-height:1.5;">
                A password reset was triggered for a client portal account. If this was not authorized, take immediate action.
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:32px;">
              <h1 style="margin:0 0 8px 0; font-size:18px; color:#7F1D1D; font-family:'DM Sans', Arial, sans-serif;">
                Password Reset Notice
              </h1>
              <p style="margin:0 0 24px 0; font-size:14px; color:#6B7280; font-family:'DM Sans', Arial, sans-serif; line-height:1.5;">
                The following client account has been assigned a new temporary password. Share it with the client through a secure channel and instruct them to change it immediately upon login.
              </p>

              <!-- Client Info -->
              <p style="margin:0 0 8px 0; font-size:11px; font-weight:700; color:#9CA3AF; font-family:'DM Sans', Arial, sans-serif; letter-spacing:1px; text-transform:uppercase;">
                Account Details
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #FCA5A5; border-radius:6px; margin-bottom:24px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding:6px 0; font-size:13px; color:#6B7280; font-family:'DM Sans', Arial, sans-serif; width:90px;">Name</td>
                        <td style="padding:6px 0; font-size:14px; color:#373E48; font-family:'DM Sans', Arial, sans-serif; font-weight:600;">${full_name}</td>
                      </tr>
                      <tr>
                        <td style="padding:6px 0; font-size:13px; color:#6B7280; font-family:'DM Sans', Arial, sans-serif;">Email</td>
                        <td style="padding:6px 0; font-size:14px; color:#0363DC; font-family:'JetBrains Mono', Consolas, monospace; font-weight:600;">${email}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- New Password Box -->
              <p style="margin:0 0 8px 0; font-size:11px; font-weight:700; color:#9CA3AF; font-family:'DM Sans', Arial, sans-serif; letter-spacing:1px; text-transform:uppercase;">
                Temporary Password
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#FEF2F2; border:1px dashed #FCA5A5; border-radius:6px; margin-bottom:24px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <span style="font-size:18px; color:#DC2626; font-family:'JetBrains Mono', Consolas, monospace; font-weight:700; letter-spacing:1.5px;">${password}</span>
                  </td>
                </tr>
              </table>

              <p style="margin:0; font-size:12px; color:#6B7280; font-family:'DM Sans', Arial, sans-serif; line-height:1.5;">
                This is an automated security message from VaultX Global. Do not forward this email or share these credentials outside of authorized personnel.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#FEF2F2; padding:16px 32px; text-align:center; border-top:1px solid #FCA5A5;">
              <span style="font-size:11px; color:#9CA3AF; font-family:'DM Sans', Arial, sans-serif;">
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

module.exports = clientForgotPasswordEmailTemplate;