import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

export const couponsResource = new Command("coupons")
  .description("Manage coupons");

// -- LIST --
couponsResource
  .command("list")
  .description("List all coupons")
  .option("--fields <cols>", "Comma-separated columns to display")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText("after", "\nExamples:\n  codeline-cli coupons list\n  codeline-cli coupons list --json")
  .action(async (opts: { json?: boolean; format?: string; fields?: string }) => {
    try {
      const data = await client.post("/list_coupons", {});
      output(data, { json: opts.json, format: opts.format, fields: opts.fields?.split(",") });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// -- CREATE --
couponsResource
  .command("create")
  .description("Create a new coupon")
  .requiredOption("--code <code>", "Coupon code")
  .requiredOption("--discount <n>", "Discount amount (percentage or fixed)")
  .option("--type <type>", "Discount type: percentage or fixed", "percentage")
  .option("--max-uses <n>", "Maximum number of uses")
  .option("--expires-at <date>", "Expiration date (ISO 8601)")
  .option("--product-id <id>", "Restrict to a specific product")
  .option("--json", "Output as JSON")
  .addHelpText(
    "after",
    '\nExamples:\n  codeline-cli coupons create --code SAVE20 --discount 20\n  codeline-cli coupons create --code FLAT10 --discount 10 --type fixed --max-uses 100\n  codeline-cli coupons create --code LAUNCH --discount 50 --expires-at "2026-12-31" --json',
  )
  .action(async (opts: {
    code: string;
    discount: string;
    type?: string;
    maxUses?: string;
    expiresAt?: string;
    productId?: string;
    json?: boolean;
  }) => {
    try {
      const body: Record<string, unknown> = {
        code: opts.code,
        discountAmount: Number(opts.discount),
      };
      if (opts.type) body.type = opts.type;
      if (opts.maxUses) body.max_uses = Number(opts.maxUses);
      if (opts.expiresAt) body.expires_at = opts.expiresAt;
      if (opts.productId) body.product_id = opts.productId;
      const data = await client.post("/create_coupon", body);
      output(data, { json: opts.json });
    } catch (err) {
      handleError(err, opts.json);
    }
  });
