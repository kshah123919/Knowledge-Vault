import { Router } from "express";
import { verifyJWT } from "../middleware/auth.middleware.js";
import { registerUser,
    loginUser
     ,getCurrentUser
     ,logoutUser,
    refreshAccessToken,
    changeCurrentPassword,
    updateAccount,
    updateAvatar,
    getProfile,
    removeAvatar
    } from "../controllers/user.controllers.js";
import upload from "../middleware/multer.middleware.js";
    const router = Router();
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", verifyJWT, getProfile);
router.get("/current-user", verifyJWT, getCurrentUser);
router.post("/logout", verifyJWT, logoutUser);
router.post("/refresh-token",refreshAccessToken);
router.patch("/change-password",verifyJWT,changeCurrentPassword)//we are updating existing data so use patch
router.patch("/update-account",verifyJWT,updateAccount)//we are updating existing data so use patch
router.patch("/update-avatar",verifyJWT,upload.single("avatar"),updateAvatar)
router.delete("/remove-avatar",verifyJWT,removeAvatar)




export default router;