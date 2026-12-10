 // Standalone HelixAI feature foundation.
 // This module provides input validation and record creation.
 // Application integration is intentionally left to a follow-up change.

export const requiredFields = ["toolName","description","inputSchema"];

export function validateToolRegistry(input = {}) {
  const errors = requiredFields.filter((field) => {
    const value = input[field];

    return (
      value === undefined ||
      value === null ||
      (typeof value === "string" && value.trim() === "")
    );
  });

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function createToolRegistry(input = {}) {
  const validation = validateToolRegistry(input);

  if (!validation.valid) {
    throw new Error(
      "Invalid tool-registry record. Missing fields: " +
      validation.errors.join(", ")
    );
  }

  return {
    ...input,
    createdAt: input.createdAt ?? new Date().toISOString(),
  };
}
