import jwt from "jsonwebtoken";
import createError from "http-errors";
import User from "../models/User.js";

// Here we want to check whether, as part of their request, the user provided a VALID token
// If they did, call next() to allow the request to go forward to the next middleware
// If they did not, immediately send a 401 error response back to the frontend
async function authenticateToken(req, res, next) {
  const { accessCookie, refreshCookie } = req.cookies;

  try {
    // When we get the "authorization" header, its value will be: "Bearer <JWT>"
    // const token = authorization.split(" ")[1]; // split string: index 0 = "Bearer", index 1 = token

    if (!accessCookie && !refreshCookie) {
      throw new Error("User could not be authenticated. Please try again.");
    }

    let token;

    if (refreshCookie) {
      token = refreshCookie; //if refresh cookie is truthy value, we know we'll send a request to /refrsh-token
    } else {
      // for everything else, we use accessCookie
      token = accessCookie;
    }

    if (!token) {
      throw new Error("User could not be authenticated. Please try again");
    }

    // If we got a token from the header, try to verify it
    const { id } = jwt.verify(token, process.env.SECRET_KEY);

    const foundUser = await User.findById(id);

    if (foundUser) {
      req.user = foundUser;
    } else {
      return next(createError(404, "User not found"));
    }

    // If the token is valid, go on to the next middleware
    next();
  } catch (err) {
    next(createError(401, err.message));
  }
}

export default authenticateToken;
