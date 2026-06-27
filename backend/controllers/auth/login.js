const pool = require('../../config/database');

const Login = async (email) =>{
    const result = await pool.query(
        'SELECT * FROM users WHERE email = $1',
        [email]
    );

    const user = result.rows[0];

    if (!user){
        const error = new Error('Invalid Credentials');
        error.statusCode = 401;
        throw error;
    }

    if (user.status !== 'active'){
        const error = new Error('Your account is not active. Please contact support.');
        error.statusCode = 403;
        throw error;
    }

    return{
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        role: user.role,
        password_hash: user.password_hash,
        password_reset_required: user.password_reset_required,
    };
};

module.exports = {Login};