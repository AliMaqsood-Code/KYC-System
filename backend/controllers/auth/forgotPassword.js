const pool = require('../../config/database');
const transporter = require('../../config/email');
const forgotPasswordEmailTemplate = require('../../utils/emailTemplates/forgotPasswordEmailTemplate');

const forgotPassword = async (email, plainPassword, newPasswordHash) => {
    const result = await pool.query(
        `UPDATE users SET password_hash = $1 WHERE email = $2 RETURNING id, full_name, email`,
        [newPasswordHash, email]
    );

    const user = result.rows[0];

    if (!user) {
        const error = new Error('No account found with that email.');
        error.statusCode = 404;
        throw error;
    }

    const passwordResetRequired = await pool.query(
        `UPDATE users SET password_reset_required = true WHERE id = $1`,
        [user.id]
    )

    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.COMPANY_EMAIL,
        subject: `Password Reset - ${user.full_name}`,
        html: forgotPasswordEmailTemplate({
            full_name: user.full_name,
            email: user.email,
            password: plainPassword,
        })
    });

    return user;
};

module.exports = { forgotPassword };