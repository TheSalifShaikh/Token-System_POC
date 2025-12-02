// src/models/TokenStore.ts

import { Schema, model, Document } from "mongoose";

/**
 * Represents a single profile and its associated token.
 */
export interface ProfileEntry {
  profileId: string;
  token: string;
}

/**
 * Main Token Store document:
 * One owner -> multiple profile tokens
 */
export interface TokenStore extends Document {
  ownerId: string;
  profiles: ProfileEntry[];
}

/**
 * Schema for a single profile entry
 * (Stored as an array inside TokenStore)
 */
const ProfileEntrySchema = new Schema<ProfileEntry>(
  {
    profileId: { type: String, required: true },
    token: { type: String, required: true },
  },
  {
    _id: false, // Prevents MongoDB from adding a separate _id for each profile entry
  }
);

/**
 * Schema for the TokenStore collection.
 * Stores all tokens for a single owner.
 */
const TokenStoreSchema = new Schema<TokenStore>(
  {
    ownerId: {
      type: String,
      required: true,
      unique: true, // Only one document per owner
    },
    profiles: {
      type: [ProfileEntrySchema],
      default: [],
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt 
  }
);

/**
 * The TokenStore model (collection name: "tokenstores")
 */
export const TokenStoreModel = model<TokenStore>(
  "TokenStore",
  TokenStoreSchema
);
