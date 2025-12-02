import { Router } from "express";
import {
  storeTokens,
  updateProfile,
  bulkUpdate,
} from "../controllers/profileController";
import { singleUserAuth } from "../middleware/auth";

const router = Router();

// Attach the single-user mock authentication
router.use(singleUserAuth);

router.post("/tokens", storeTokens);
router.put("/:profileId", updateProfile);
router.put("/bulk/update", bulkUpdate);

export default router;
