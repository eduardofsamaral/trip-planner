import { expect, test } from "@playwright/test";

test.describe("Temporary diagnostic isolation proof for #495", () => {
  test("attractions failure is reported independently", async () => {
    expect("intentional attractions probe", "PROOF: independent attractions failure").toBe("passing attractions probe");
  });

  test("gastronomy failure is reported independently", async () => {
    expect("intentional gastronomy probe", "PROOF: independent gastronomy failure").toBe("passing gastronomy probe");
  });
});
