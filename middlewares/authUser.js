import jwt from "jsonwebtoken";

const authUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    let token;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    } else {
      token = req.headers.token; // Fallback in case of raw token header
    }

    if (!token) {
      return res.json({ success: false, message: "Not Authorized. Login Again" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded || !decoded.id) {
      return res.json({ success: false, message: "Not Authorized. Login Again" });
    }

    req.body.userId = decoded.id;
    next();
  } catch (error) {
    console.error(error);
    return res.status(401).json({ success: false, message: "Not Authorized. Login Again" });
  }
};

export default authUser;
