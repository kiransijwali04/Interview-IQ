import axios from "axios";
import jwt from "jsonwebtoken";

let certsCache = null;
let certsExpiry = 0;

const getFirebasePublicKeys = async () => {
    const now = Date.now();
    if (certsCache && now < certsExpiry) {
        return certsCache;
    }
    try {
        const response = await axios.get("https://www.googleapis.com/securetoken/v1/publickeys");
        certsCache = response.data;
        
        // Cache management using headers or 1 hour default
        const cacheControl = response.headers["cache-control"];
        let maxAge = 3600; // 1 hour default
        if (cacheControl) {
            const match = cacheControl.match(/max-age=(\d+)/);
            if (match) {
                maxAge = parseInt(match[1], 10);
            }
        }
        certsExpiry = now + maxAge * 1000;
        return certsCache;
    } catch (error) {
        console.error("Error fetching Google public certificates:", error.message);
        throw new Error("Failed to fetch auth certificates");
    }
};

export const verifyFirebaseToken = async (idToken) => {
    try {
        if (!idToken) throw new Error("No token provided");

        // Decode token header to extract the kid (Key ID)
        const decoded = jwt.decode(idToken, { complete: true });
        if (!decoded || !decoded.header || !decoded.header.kid) {
            throw new Error("Invalid JWT token structure");
        }

        const kid = decoded.header.kid;
        const certs = await getFirebasePublicKeys();
        const publicKey = certs[kid];

        if (!publicKey) {
            throw new Error("Certificate for Key ID not found");
        }

        const projectId = process.env.FIREBASE_PROJECT_ID || "interviewiq-ba6ba";

        // Verify RS256 signature and claims
        const verifiedPayload = jwt.verify(idToken, publicKey, {
            algorithms: ["RS256"],
            audience: projectId,
            issuer: `https://securetoken.google.com/${projectId}`
        });

        return verifiedPayload;
    } catch (error) {
        console.error("Firebase ID Token verification failure:", error.message);
        throw new Error("Failed to authenticate Google credentials");
    }
};
