import express from "express";
import { editUser, getUser } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
const router = express.Router();
// router.use(authMiddleware);

router.put("/update/:id", editUser);
router.get("/:id", getUser);

export default router;
