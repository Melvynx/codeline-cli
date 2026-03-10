import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

export const ordersResource = new Command("orders")
  .description("Manage orders");

// -- LIST --
ordersResource
  .command("list")
  .description("List all orders")
  .option("--limit <n>", "Max results to return")
  .option("--fields <cols>", "Comma-separated columns to display")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText("after", "\nExamples:\n  codeline-cli orders list\n  codeline-cli orders list --limit 10 --json")
  .action(async (opts: { limit?: string; json?: boolean; format?: string; fields?: string }) => {
    try {
      const body: Record<string, unknown> = {};
      if (opts.limit) body.limit = Number(opts.limit);
      const data = await client.post("/list_orders", body);
      output(data, { json: opts.json, format: opts.format, fields: opts.fields?.split(",") });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// -- GET --
ordersResource
  .command("get")
  .description("Get a specific order by ID")
  .requiredOption("--id <id>", "Order ID")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText("after", "\nExamples:\n  codeline-cli orders get --id abc123\n  codeline-cli orders get --id abc123 --json")
  .action(async (opts: { id: string; json?: boolean; format?: string }) => {
    try {
      const data = await client.post("/get_order", { orderId: opts.id });
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });
