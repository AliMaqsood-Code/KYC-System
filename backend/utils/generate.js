const crypto = require('crypto');

const generatePassword = () =>{
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lower = 'abcdefghijklmnopqrstuvwxyz';
    const digits = '0123456789';
    const special = '!@#$%^&*';
    const all = upper + lower + digits + special;

    const pick = (set) => set[crypto.randomInt(set.length)];
    const guaranteed = [
        pick(upper),
        pick(lower),
        pick(digits),
        pick(special)
    ];

    const rest = Array.from({length: 8}, () => pick(all));
    const password = [...guaranteed, ...rest]
        .map((c) => ({c, sort: crypto.randomInt(10000)}))
        .sort((a,b) => a.sort - b.sort)
        .map(({c}) => c)
        .join('');

    return password;
};

module.exports={generatePassword};