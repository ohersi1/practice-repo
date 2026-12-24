import React from "react";

export default function validateEmail(email: string): boolean {
  if (typeof email !== "string") {
    return false
  }
  const parts = email.split("@");

  if (parts.length !== 2) {
    return false;
  }
  const [local, domain] = parts;

  if(!local.trim() || !domain.trim()) {
    return false
  }

  if (!domain.includes(".")) {
    return false
  }

  return true;
}
