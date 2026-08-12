const config = {
  port: Number(process.env.PORT || 3000),
  tokenSecret: process.env.TOKEN_SECRET || "flight-school-development-secret",
  tokenLifetimeSeconds: 60 * 60
};

module.exports = { config };
