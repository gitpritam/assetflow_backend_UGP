import jwt from "jsonwebtoken";

const createAccessToken = (payload, secret, expiresIn) => {
  return jwt.sign(payload, secret, {
    expiresIn,
  });
};

const decodeAccessToken = (token, secret) => {
  return jwt.verify(token, secret);
};

export { createAccessToken, decodeAccessToken };
