import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
  try {
<<<<<<< HEAD
    const authHeader = req.headers.authorization;
    const token =
      req.headers.token ||
      (authHeader && authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null);
=======
    const token = req.headers.token;
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3

    if (!token) {
      return res.json({ success: false, message: "Not Authorized" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

<<<<<<< HEAD
    req.userId = decoded.id;
=======
    req.userId = decoded.id;   
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3

    next();

  } catch (error) {
    console.log(error);
<<<<<<< HEAD
    res.json({ success: false, message: "Invalid or expired token" });
=======
    res.json({ success: false, message: "Error" });
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
  }
};

export default authMiddleware;