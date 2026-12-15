import React from "react";

export default function validateEmail(email: string): boolean {
  return email.includes("@");
}
