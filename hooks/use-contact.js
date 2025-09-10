"use client";

import { useState } from "react";
import { useConvexMutation } from "@/hooks/use-convex-query";
import { api } from "@/convex/_generated/api";

export function useContact() {
  const sendMessage = useConvexMutation(api.contact.sendMessage);

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleContact = async ({ name, email, message }) => {
    try {
      setLoading(true);
      await sendMessage({ name, email, message });
      setStatus({ type: "success", text: "Message sent successfully!" });
    } catch (err) {
      setStatus({ type: "error", text: err.message || "Something went wrong." });
    } finally {
      setLoading(false);
    }
  };

  return { handleContact, loading, status };
}
