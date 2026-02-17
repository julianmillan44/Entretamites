const crypto = require('crypto');

const target = '49f68a5c8493ec2c0bf489821c21fc3b';
const caracteres = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

function calcularMD5(texto) {
    return crypto.createHash('md5').update(texto).digest('hex');
}

function encontrarPassword() {
    for (let i = 0; i < caracteres.length; i++) {
        for (let j = 0; j < caracteres.length; j++) {
            const password = caracteres[i] + caracteres[j];
            const hash = calcularMD5(password);
            
            if (hash === target) {
                console.log( password);
                return password;
            }
        }
    }
    return null;
}

encontrarPassword();
