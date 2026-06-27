const pool = require('../../config/database');
const transporter = require('../../config/email');
const registrationEmailTemplate = require('../../utils/emailTemplates/registrationEmailTemplate');

const registerAgent = async (full_name, email, password, password_hash, createdBy) => {
    const client = await pool.connect();

    try{
        await client.query('BEGIN');

        const existing = await client.query(
            'SELECT id FROM users WHERE email = $1',
            [email]
        );

        if (existing.rows.length > 0){
            const error = new Error('This email is already registered.');
            error.statusCode = 409;
            throw error;
        }

        const result = await client.query(
            `INSERT INTO users (full_name, email, password_hash, role, created_by)
            VALUES ($1, $2, $3, 'trainee', $4)
            RETURNING id, full_name, email, role, status, created_at`,
            [full_name, email, password_hash, createdBy]
        );

        const newUser = result.rows[0];

        const passwordResetRequired = await client.query(
            `UPDATE users SET password_reset_required = true WHERE id = $1`,
            [newUser.id]
        )

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.COMPANY_EMAIL,
            subject: `New Agent Registration ${newUser.full_name}`,
            html: registrationEmailTemplate({
                full_name,
                email,
                password,
                role: newUser.role,
            })
        });
        await client.query('COMMIT');
        return newUser;
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
};

module.exports = {registerAgent};