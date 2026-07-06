const pool = require('../../../config/database');
const transporter = require('../../../config/email');
const clientRegistrationEmailTemplate = require('../../../utils/emailTemplates/clientRegistrationEmailTemplate');

const createClient = async (full_name, email, password, password_hash, createdBy) => {
    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        const existing = await client.query(
            'SELECT id FROM clients WHERE email = $1',
            [email]
        );

        if (existing.rows.length > 0) {
            const error = new Error('This email is already registered.');
            error.statusCode = 409;
            throw error;
        }

        const result = await client.query(
            `INSERT INTO clients (full_name, email, password_hash, created_by)
            VALUES ($1, $2, $3, $4)
            RETURNING id, full_name, email, status, created_at`,
            [full_name, email, password_hash, createdBy]
        );

        const newClient = result.rows[0];

        await client.query(
            `UPDATE clients SET password_reset_required = true WHERE id = $1`,
            [newClient.id]
        );

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.COMPANY_EMAIL,
            subject: `New Client Account Created ${newClient.full_name}`,
            html: clientRegistrationEmailTemplate({
                full_name,
                email,
                password,
            })
        });

        await client.query('COMMIT');
        return newClient;
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
};

module.exports = { createClient };