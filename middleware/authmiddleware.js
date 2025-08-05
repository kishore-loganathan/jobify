import { UnauthenticatedError} from "../error/customError.js";
import { BadRequestError } from "../error/customError.js";
import { verifyJWT } from "../utilss/tokenUtils.js";
export const authenticateUser = (req, res, next) => {
  // 1. Log the cookies to check if the token exists
  console.log("Cookies:", req.cookies);

  const { token } = req.cookies;
  if (!token) {
    throw new UnauthenticatedError("Authentication invalid: No token found.");
  }

    try {
      const { userId, role } = verifyJWT(token);
      const testUser = userId === '6820a0cd3224506a2a74f7de';
      req.user = { userId, role, testUser };
      next();
    }
    catch (error) {
    console.error("Error in Authentication Middleware:", error);
    throw new UnauthenticatedError("Authentication invalid");
  }
};
export const authorizePermissions = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      throw new UnauthenticatedError("Unauthorized to access this route");
    }
    next();
  };
};
export const checkForTestUser = (req, res, next) => {
  if (req.user.testUser) {
    throw new BadRequestError("Demo User. Read Only!");
  }
  next();
};

