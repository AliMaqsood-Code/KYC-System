const bcrypt= require('bcrypt');
const crypto = require('crypto');

const hashPassword = async (password) =>{
    return await bcrypt.hash(password, 12);
};

const comparePassword = async (password, hashedPassword) =>{
    return await bcrypt.compare(password, hashedPassword);
};

const tokenHash = (token) =>{
    return crypto.createHash('sha256').update(token).digest('hex');
}

module.exports = {hashPassword, comparePassword, tokenHash};