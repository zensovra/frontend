import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact-schema";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  company: "",
  subject: "Starter plan inquiry",
  message: "We manage about 400 sensors across two sites.",
};

describe("contact form validation", () => {
  it("accepts a complete inquiry with company left empty", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects a message shorter than 10 characters", () => {
    expect(contactSchema.safeParse({ ...valid, message: "Hi there" }).success).toBe(false);
  });
});
