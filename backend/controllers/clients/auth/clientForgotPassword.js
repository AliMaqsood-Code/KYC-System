const pool = require('../../../config/database');
const transporter = require('../../../config/email');
const clientForgotPasswordEmailTemplate = require('../../../utils/emailTemplates/clientForgotPasswordEmailTemplate');

const clientForgotPassword = async (email, plainPassword, newPasswordHash) => {
    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        const result = await client.query(
            `UPDATE clients
            SET password_hash = $1, password_reset_required = true
            WHERE email = $2
            RETURNING id, full_name, email`,
            [newPasswordHash, email]
        );

        const user = result.rows[0];

        if (!user) {
            const error = new Error('No account found with that email.');
            error.statusCode = 404;
            throw error;
        }

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.COMPANY_EMAIL,
            subject: `Password Reset - ${user.full_name}`,
            html: clientForgotPasswordEmailTemplate({
                full_name: user.full_name,
                email: user.email,
                password: plainPassword,
            })
        });

        await client.query('COMMIT');
        return user;
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
};

module.exports = { clientForgotPassword };