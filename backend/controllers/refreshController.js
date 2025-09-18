import jwt from "jsonwebtoken";

export function refreshTokens(req, res, next) {
  // Create JWTs
  const accessToken = jwt.sign({ id: req.user.id }, process.env.SECRET_KEY, { expiresIn: "15m" });
  const refreshToken = jwt.sign({ id: req.user.id }, process.env.SECRET_KEY, { expiresIn: "1d" });

  res.json({ 
    accessToken,
    refreshToken
  });
} 
