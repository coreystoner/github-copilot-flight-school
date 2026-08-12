const crypto = require("node:crypto");
const { config } = require("./config");

function hashPassword(password) {
  return crypto.createHash("sha256").update(password).digest("hex");
}

function safeEqual(left, right) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length &&
    crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

function encode(value) {
  return Buffer.from(JSON.stringify(value)).toString("base64url");
}

function sign(value) {
  return crypto
    .createHmac("sha256", config.tokenSecret)
    .update(value)
    .digest("base64url");
}

function createToken(user) {
  const payload = encode({
    sub: user.id,
    exp: Math.floor(Date.now() / 1000) + config.tokenLifetimeSeconds
  });
  return `${payload}.${sign(payload)}`;
}

function verifyToken(token) {
  const [payload, signature] = String(token || "").split(".");
  if (!payload || !signature || !safeEqual(sign(payload), signature)) {
    return null;
  }

  try {
    const claims = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return claims.exp > Math.floor(Date.now() / 1000) ? claims : null;
  } catch {
    return null;
  }
}

function authenticateRequest(request, findUserById) {
  const [scheme, token] = String(request.headers.authorization || "").split(" ");
  if (scheme !== "Bearer") {
    return null;
  }

  const claims = verifyToken(token);
  return claims ? findUserById(claims.sub) : null;
}

module.exports = {
  authenticateRequest,
  createToken,
  hashPassword,
  safeEqual,
  verifyToken
};
