import { Router } from "express";
import {
  storeTokens,
  updateProfile,
  bulkUpdate,
  updateToken,
} from "../controllers/profileController";
import { singleUserAuth } from "../middleware/auth";

const router = Router();

// Attach the single-user mock authentication
router.use(singleUserAuth);

router.post("/tokens", storeTokens);
router.post("/:profileId/token", updateToken);
router.post("/:profileId", updateProfile);
router.post("/bulk/update", bulkUpdate);

export default router;
