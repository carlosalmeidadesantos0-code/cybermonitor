require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const slowDown = require("express-slow-down");
const bcrypt = require("bcrypt");

const app = express();

app.use(helmet({
  contentSecurityPolicy: {
    useDefaults: true,
    directives: {
      "default-src": ["'self'"],
      "script-src": ["'self'"],
      "style-src": ["'self'", "'unsafe-inline'"],
      "img-src": ["'self'"],
      "connect-src": ["'self'"],
      "object-src": ["'none'"],
      "base-uri": ["'self'"],
      "frame-ancestors": ["'none'"]
    }
  },
  crossOriginEmbedderPolicy: false
}));

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false
});
app.use(limiter);

const speedLimiter = slowDown({
  windowMs: 60 * 1000,
  delayAfter: 20,
  delayMs: 250
});
app.use(speedLimiter);

app.use(express.json());
app.use(express.static("public", {
  etag: true,
  maxAge: "1h",
  setHeaders(res){
    res.setHeader("X-Content-Type-Options", "nosniff");
  }
}));

const USER = process.env.ADMIN_USER || "imperial";
const PASS_HASH = process.env.ADMIN_PASS_HASH || "$2b$10$Q7hD6d3bQh8m9H.9jQ5qre8xkQ3b6DqSx9p9zvXw1GQw3r2QpQ4aS";

const loginLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 20,
  message: { message: "Muitas tentativas. Tente mais tarde." }
});
app.post("/api/login", loginLimiter, async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ message: "Dados inválidos." });

  const userOK = (username === USER);
  const passOK = await bcrypt.compare(password, PASS_HASH).catch(()=>false);

  if (userOK && passOK) {
    return res.status(200).json({ ok: true });
  }
  return res.status(401).json({ message: "Usuário ou senha incorretos." });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor ON na porta ${PORT}`);
});
