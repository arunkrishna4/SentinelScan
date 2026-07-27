const { auth } = require("../config/firebase");

const authMiddleware = async (req, res, next) => {

    try {

        // Step 1
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: "Authorization header missing."
            });
        }

        if (!authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Invalid authorization format."
            });
        }


        console.log("Authorization Header:", authHeader);

        const token = authHeader.replace("Bearer ", "");

        console.log("Token starts with:", token.substring(0, 30));
        console.log("Token length:", token.length);

        // Step 3
        const decodedToken = await auth.verifyIdToken(token);

        // Step 4
        req.user = decodedToken;
        next();

    }
    catch (error) {
        console.error(error);

        return res.status(401).json({
            success: false,
            message: error.message
        });
    }

}

module.exports = { authMiddleware };