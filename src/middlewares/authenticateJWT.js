import { verifyAccessToken } from '../utils/jwtUtils.js';

export function authenticateJWT(req, res, next) {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.substring(7);
        const decoded = verifyAccessToken(token);
        if (decoded) {
            req.user = decoded.username;
            next();
        } else {
            res.status(401).send('Token inválido ou expirado');
        }
    } else {
        res.status(401).send('Token JWT não fornecido');
    }
}
