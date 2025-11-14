import jwt from 'jsonwebtoken';

const ACCESS_TOKEN_SECRET = 'superXChaveSecreta!!!';
const REFRESH_TOKEN_SECRET = 'superXRefreshChaveSecreta!!!';
const ACCESS_TOKEN_EXPIRATION = '10m';
const REFRESH_TOKEN_EXPIRATION = '7d';

let refreshTokens = [];

export function generateAccessToken(username) {
    return jwt.sign({ username }, ACCESS_TOKEN_SECRET, { expiresIn: ACCESS_TOKEN_EXPIRATION });
}

export function generateRefreshToken(username) {
    const token = jwt.sign({ username }, REFRESH_TOKEN_SECRET, { expiresIn: REFRESH_TOKEN_EXPIRATION });
    refreshTokens.push(token);
    return token;
}

export function verifyAccessToken(token) {
    try {
        return jwt.verify(token, ACCESS_TOKEN_SECRET);
    } catch (err) {
        return null;
    }
}

export function verifyRefreshToken(token) {
    try {
        if (!refreshTokens.includes(token)) return null;
        return jwt.verify(token, REFRESH_TOKEN_SECRET);
    } catch (err) {
        return null;
    }
}

export function revokeRefreshToken(token) {
    refreshTokens = refreshTokens.filter(t => t !== token);
}
