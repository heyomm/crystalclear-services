import { describe, expect, it } from "vitest";

import { emptyEnquiry } from "@/crystal-clear/data/enquiry.js";
import {
  buildEnquiryMessage,
  buildWhatsAppUrl,
  normalisePhone,
  validateEnquiry,
} from "@/crystal-clear/lib/enquiry.js";

describe("Crystal Clear enquiry", () => {
  const validEnquiry = {
    ...emptyEnquiry,
    name: "Asha Mehta",
    phone: "9226427664",
    service: "RO Repair",
  };

  it("accepts a valid 10-digit Indian mobile number and selected service", () => {
    expect(validateEnquiry(validEnquiry)).toEqual({});
  });

  it("normalizes country and trunk prefixes before validation", () => {
    expect(normalisePhone("+91 92264 27664")).toBe("9226427664");
    expect(normalisePhone("09226427664")).toBe("9226427664");
  });

  it("rejects missing details and messages longer than 800 characters", () => {
    const errors = validateEnquiry({
      ...emptyEnquiry,
      name: "A",
      phone: "12345",
      message: "x".repeat(801),
    });

    expect(Object.keys(errors).sort()).toEqual(["message", "name", "phone", "service"]);
  });

  it("prepares a WhatsApp message for the original business number", () => {
    const url = buildWhatsAppUrl(buildEnquiryMessage(validEnquiry));

    expect(url.startsWith("https://wa.me/919226427664?text=")).toBe(true);
    expect(url).toContain(encodeURIComponent("Service: RO Repair"));
  });
});