 // Standalone HelixAI feature foundation.
 // This module provides input validation and record creation.
 // Application integration is intentionally left to a follow-up change.

export const requiredFields = ["documentId","chunkIndex","content"];

export function validateDocumentChunking(input = {}) {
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

export function createDocumentChunking(input = {}) {
  const validation = validateDocumentChunking(input);

  if (!validation.valid) {
    throw new Error(
      "Invalid document-chunking record. Missing fields: " +
      validation.errors.join(", ")
    );
  }

  return {
    ...input,
    createdAt: input.createdAt ?? new Date().toISOString(),
  };
}
