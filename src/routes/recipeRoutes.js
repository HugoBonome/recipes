import express from 'express';
import { recipeController } from '../controllers/recipeController.js';
import { validateUser } from '../services/userService.js';
import {
    generateAccessToken,
    generateRefreshToken,
    verifyRefreshToken,
    revokeRefreshToken
} from '../utils/jwtUtils.js';
import { authenticateJWT } from '../middlewares/authenticateJWT.js';

const router = express.Router();

router.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (validateUser(username, password)) {
        const accessToken = generateAccessToken(username);
        const refreshToken = generateRefreshToken(username);
        res.json({
            accessToken: `Bearer ${accessToken}`,
            refreshToken
        });
    } else {
        res.status(401).send('Credenciais inválidas');
    }
});

router.post('/token', (req, res) => {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.sendStatus(401);

    const decoded = verifyRefreshToken(refreshToken);
    if (!decoded) return res.status(403).send('Refresh token inválido');

    const newAccessToken = generateAccessToken(decoded.username);
    res.json({ accessToken: `Bearer ${newAccessToken}` });
});

router.post('/logout', (req, res) => {
    const { refreshToken } = req.body;
    revokeRefreshToken(refreshToken);
    res.sendStatus(204);
});

router.get('/receitas', authenticateJWT, recipeController.get);
router.get('/receitas/:id', authenticateJWT, recipeController.getById);
router.put('/receitas/:id', authenticateJWT, recipeController.update);
router.post('/receitas/adicionar', authenticateJWT, recipeController.create);

export const recipeRoutes = router;