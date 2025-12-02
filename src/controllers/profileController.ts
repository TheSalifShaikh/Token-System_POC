import { Request, Response } from "express";
import { TokenStoreModel } from "../models/TokenStore";
import chalk from "chalk";
/**
 * Save list of { profileId, token }
 */
export async function storeTokens(req: Request, res: Response) {
  try {
    const { profiles } = req.body;

    if (!Array.isArray(profiles)) {
      res
        .status(400)
        .json({ success: false, message: "profiles must be an array" });
      return;
    }

    const ownerId = req.user!.id;

    const document = await TokenStoreModel.findOneAndUpdate(
      { ownerId },
      { ownerId, profiles },
      { upsert: true, new: true }
    );

    res.status(200).json({
      success: true,
      message: "Tokens stored successfully",
      data: document,
    });
  } catch (err: unknown) {
    const error = err as Error;
    console.error("Error storing tokens:", error);
    res.status(500).json({
      success: false,
      message: error?.message || "Internal server error",
    });
  }
}

/**
 * Update stored token
 */
export async function updateToken(req: Request, res: Response) {
  try {
    const { profileId } = req.params;
    const { token } = req.body;
    console.log(req.body.token);

    if (token === "") {
      res
        .status(400)
        .json({ success: false, message: "token must not be empty" });
      return;
    }

    const ownerId = req.user!.id;
    const store = await TokenStoreModel.findOne({ ownerId });

    if (!store) {
      res
        .status(200)
        .json({ success: false, message: "No token list found", data: [] });
      return;
    }

    const profile = store.profiles.find((p) => p.profileId === profileId);

    if (!profile) {
      res
        .status(200)
        .json({ success: false, message: "Profile token not found", data: [] });
      return;
    }

    const document = await TokenStoreModel.updateOne(
      { "profiles.profileId": profileId },
      { $set: { "profiles.$.token": token } }
    );

    res.status(200).json({
      success: true,
      message: "Tokens updated successfully",
      data: document,
    });
  } catch (err: unknown) {
    const error = err as Error;
    console.error("Error storing tokens:", error);
    res.status(500).json({
      success: false,
      message: error?.message || "Internal server error",
    });
  }
}

/**
 * Update a *single* profile using its stored token
 */
export async function updateProfile(req: Request, res: Response) {
  try {
    const { profileId } = req.params;
    const { updateData } = req.body;

    const ownerId = req.user!.id;
    const store = await TokenStoreModel.findOne({ ownerId });

    if (!store) {
      res
        .status(200)
        .json({ success: false, message: "No token list found", data: [] });
      return;
    }

    const profile = store.profiles.find((p) => p.profileId === profileId);

    if (!profile) {
      res
        .status(200)
        .json({ success: false, message: "Profile token not found", data: [] });
      return;
    }

    // POC — simulate external API update
    console.log(`Using token ${profile.token} to update profile ${profileId}`);

    console.log(chalk.blueBright("\n────────────────────────────────────────"));
    console.log(chalk.green("Single Profile Update Request"));
    console.log(chalk.blueBright("────────────────────────────────────────"));
    console.log(chalk.white(`Profile ID: ${chalk.yellow(profileId)}`));
    console.log(chalk.white(`Using Token: ${chalk.cyan(profile.token)}`));
    console.log(chalk.white(`Updated Data:`), updateData);
    console.log(chalk.blueBright("────────────────────────────────────────\n"));

    res.status(200).json({
      success: true,
      message: `Profile ${profileId} updated successfully`,
      data: profile.token,
    });
  } catch (err: unknown) {
    const error = err as Error;
    console.error("Update error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
}

/**
 * Bulk update multiple profiles
 */
export async function bulkUpdate(req: Request, res: Response) {
  try {
    const { profileIds, updateData } = req.body;

    if (!Array.isArray(profileIds)) {
      return res
        .status(400)
        .json({ success: false, message: "profileIds must be array" });
    }

    const ownerId = req.user!.id;
    const store = await TokenStoreModel.findOne({ ownerId });

    if (!store) {
      return res
        .status(200)
        .json({ success: false, message: "Token list not found", data: [] });
    }

    const matched = store.profiles.filter((p) =>
      profileIds.includes(p.profileId)
    );

    console.log(chalk.blueBright("\n────────────────────────────────────────"));
    console.log(chalk.green("Bulk Profile Update Request"));
    console.log(chalk.blueBright("────────────────────────────────────────"));
    console.log(
      chalk.white(`Profiles to Update: ${chalk.yellow(profileIds.join(", "))}`)
    );
    console.log(chalk.white(`Update Payload:`), updateData);
    console.log(chalk.blueBright("────────────────────────────────────────"));

    matched.forEach((p) => {
      console.log(
        chalk.white(
          `Updating ${chalk.yellow(p.profileId)} using token ${chalk.cyan(
            p.token
          )}`
        )
      );
    });

    console.log(chalk.blueBright("────────────────────────────────────────\n"));

    res.status(200).json({
      success: true,
      message: "Bulk update completed",
      data: matched.map((p) => p.profileId),
    });
  } catch (err: unknown) {
    const error = err as Error;
    console.error("Bulk update error:", error);
    res.status(500).json({
      success: false,
      message: error?.message || "Internal server error",
    });
  }
}
