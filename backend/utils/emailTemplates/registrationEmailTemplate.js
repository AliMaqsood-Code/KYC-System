const registrationEmailTemplate = ({ full_name, email, password, role }) => {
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
        <table role="presentation" width="480" cellpadding="0" cellspacing="0" style="background-color:#FFFFFF; border-radius:8px; overflow:hidden; border:1px solid #D1D5DB;">

          <!-- Header -->
          <tr>
            <td style="background-color:#062252; padding:24px 32px;">
              <span style="color:#FFFFFF; font-size:20px; font-weight:700; font-family:'DM Sans', Arial, sans-serif;">
                VaultX Global
              </span>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:32px;">
              <h1 style="margin:0 0 8px 0; font-size:18px; color:#062252; font-family:'DM Sans', Arial, sans-serif;">
                New Agent Registered
              </h1>
              <p style="margin:0 0 24px 0; font-size:14px; color:#6B7280; font-family:'DM Sans', Arial, sans-serif; line-height:1.5;">
                A new agent account has been created. Credentials are below — please store them securely.
              </p>

              <!-- Details table -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F4F5F7; border-radius:6px; margin-bottom:24px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding:6px 0; font-size:13px; color:#6B7280; font-family:'DM Sans', Arial, sans-serif; width:90px;">Name</td>
                        <td style="padding:6px 0; font-size:14px; color:#373E48; font-family:'DM Sans', Arial, sans-serif; font-weight:600;">${full_name}</td>
                      </tr>
                      <tr>
                        <td style="padding:6px 0; font-size:13px; color:#6B7280; font-family:'DM Sans', Arial, sans-serif;">Role</td>
                        <td style="padding:6px 0; font-size:14px; color:#373E48; font-family:'DM Sans', Arial, sans-serif; font-weight:600; text-transform:capitalize;">${role}</td>
                      </tr>
                      <tr>
                        <td style="padding:6px 0; font-size:13px; color:#6B7280; font-family:'DM Sans', Arial, sans-serif;">Email</td>
                        <td style="padding:6px 0; font-size:14px; color:#0363DC; font-family:'JetBrains Mono', Consolas, monospace; font-weight:600;">${email}</td>
                      </tr>
                      <tr>
                        <td style="padding:6px 0; font-size:13px; color:#6B7280; font-family:'DM Sans', Arial, sans-serif;">Password</td>
                        <td style="padding:6px 0; font-size:14px; color:#DC2626; font-family:'JetBrains Mono', Consolas, monospace; font-weight:600; letter-spacing:0.5px;">${password}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <p style="margin:0; font-size:12px; color:#6B7280; font-family:'DM Sans', Arial, sans-serif; line-height:1.5;">
                This is an automated message from VaultX Global. Do not forward this email or share these credentials outside of authorized personnel.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#F4F5F7; padding:16px 32px; text-align:center;">
              <span style="font-size:11px; color:#6B7280; font-family:'DM Sans', Arial, sans-serif;">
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

module.exports = registrationEmailTemplate;