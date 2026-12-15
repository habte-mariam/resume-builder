import { Router } from "express";
import crypto from "node:crypto";
import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { profiles } from "../db/schema.js";

const router = Router();

function parseId(rawId: string): number | null {
  const parsed = Number(rawId);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
}

// 1. አዲስ ሪዙሜ ለመፍጠር
router.post("/", async (req, res) => {
  try {
    const { title } = req.body ?? {};

    const newProfile = await db
      .insert(profiles)
      .values({
        fullName: title || "Untitled Name",
        email: `user_${crypto.randomUUID()}@example.com`,
        phoneNumber: null,
        altPhone: null,
        jobTitle: null,
        gender: null,
        age: null,
        nationality: null,
        telegram: null,
        updatedAt: new Date(),
      })
      .returning();

    res.status(201).json(newProfile[0]);
  } catch (error) {
    console.error("❌ Create Error:", error);
    res.status(500).json({ error: "ዳታቤዝ ላይ መመዝገብ አልተቻለም" });
  }
});

// 2. ሁሉንም ሪዙሜዎች ለማምጣት
router.get("/", async (_req, res) => {
  try {
    const allProfiles = await db.select().from(profiles);
    res.json(allProfiles);
  } catch (error) {
    console.error("Fetch All Error:", error);
    res.status(500).json({ error: "ዳታ ማምጣት አልተቻለም" });
  }
});

// 3. አንድን ሪዙሜ በ ID ከሁሉም ተያያዥ ክፍሎች ጋር ለማምጣት
router.get("/:id", async (req, res) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: "ትክክለኛ ያልሆነ ID ነው" });
    }

    const profile = await db.query.profiles.findFirst({
      where: eq(profiles.id, id),
      with: {
        experience: true,
        education: true,
        skills: true,
        projects: true,
        awards: true,
        volunteer: true,
        publications: true,
        references: true,
        languages: true,
        interests: true,
      },
    });

    if (!profile) {
      return res.status(404).json({ error: "ሪዙሜው አልተገኘም" });
    }

    res.json(profile);
  } catch (error) {
    console.error("Fetch Error:", error);
    res.status(500).json({ error: "መረጃውን ማምጣት አልተቻለም" });
  }
});

// 4. መረጃን ለማሻሻል
router.put("/:id", async (req, res) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: "ትክክለኛ ያልሆነ ID ነው" });
    }

    const body = req.body ?? {};
    const updateFields: Record<string, unknown> = {
      updatedAt: new Date(),
    };

    const allowedKeys = [
      "fullName",
      "email",
      "phoneNumber",
      "altPhone",
      "jobTitle",
      "summary",
      "location",
      "gender",
      "age",
      "nationality",
      "telegram",
      "website",
      "github",
      "linkedin",
      "avatarUrl",
    ] as const;

    for (const key of allowedKeys) {
      if (key in body) {
        updateFields[key] = body[key];
      }
    }

    const updated = await db
      .update(profiles)
      .set(updateFields)
      .where(eq(profiles.id, id))
      .returning();

    if (updated.length === 0) {
      return res.status(404).json({ error: "ሪዙሜው አልተገኘም" });
    }

    res.json({ message: "Updated successfully", data: updated[0] });
  } catch (error) {
    console.error("Update Error:", error);
    res.status(500).json({ error: "Update failed" });
  }
});

export default router;
