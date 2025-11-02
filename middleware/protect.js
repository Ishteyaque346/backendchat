import pkg from "jsonwebtoken";
const { verify } = pkg;

async function protect(req) {
  return new Promise((resolve, reject) => {
    const token = req.cookies?.authToken;
    if (!token) return reject("no token");
    verify(token, process.env.JWTPRIVATEKEY, {}, (err, userData) => {
      if (err) reject(err);
      else resolve(userData);
    });
  });
}

export default protect;