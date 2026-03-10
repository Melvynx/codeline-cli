import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

export const productsResource = new Command("products")
  .description("Manage products");

// -- LIST --
productsResource
  .command("list")
  .description("List all products")
  .option("--fields <cols>", "Comma-separated columns to display")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText("after", "\nExamples:\n  codeline-cli products list\n  codeline-cli products list --json")
  .action(async (opts: { json?: boolean; format?: string; fields?: string }) => {
    try {
      const data = await client.post("/list_products", {});
      output(data, { json: opts.json, format: opts.format, fields: opts.fields?.split(",") });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// -- GET --
productsResource
  .command("get")
  .description("Get a specific product by ID")
  .requiredOption("--id <id>", "Product ID")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText("after", "\nExamples:\n  codeline-cli products get --id abc123\n  codeline-cli products get --id abc123 --json")
  .action(async (opts: { id: string; json?: boolean; format?: string }) => {
    try {
      const data = await client.post("/get_product", { productId: opts.id });
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });
