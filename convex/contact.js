import { mutation } from "./_generated/server";

export const sendMessage = mutation(async ({ db }, { name, email, message }) => {
  if (!name || !email || !message) {
    throw new Error("All fields are required.");
  }

  await db.insert("contacts", {
    name,
    email,
    message,
    createdAt: Date.now(),
  });

  return { success: true };
});
