const jwt = require("jsonwebtoken");

function readToken(req) {
  const header = req.headers.authorization || "";
  const [scheme, bearer] = header.split(" ");
  if (scheme === "Bearer" && bearer) {
    return bearer;
  }

  const custom = req.headers["x-auth-token"];
  if (custom) {
    return String(custom);
  }

  if (req.body && req.body.token) {
    return String(req.body.token);
  }

  if (req.query && req.query.token) {
    return String(req.query.token);
  }

  return null;
}

function authMiddleware(req, res, next) {
  const token = readToken(req);

  if (!token) {
    return res.status(401).json({
      message: "Please sign in to continue.",
    });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    return next();
  } catch (error) {
    return res.status(401).json({
      message: "Your session has expired. Please sign in again.",
    });
  }
}

module.exports = authMiddleware;
