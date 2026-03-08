import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

export const toolsResource = new Command("tools")
  .description("Run Codeline API tools directly");

// -- LIST --
toolsResource
  .command("list")
  .description("List all available tools")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText("after", "\nExamples:\n  codeline-cli tools list\n  codeline-cli tools list --json")
  .action(async (opts: { json?: boolean; format?: string }) => {
    try {
      const data = await client.get("/");
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// -- RUN --
toolsResource
  .command("run")
  .description("Run an arbitrary tool by name")
  .requiredOption("--tool <name>", "Tool name (e.g. list_products, get_user)")
  .option("--params <json>", "JSON string of parameters", "{}")
  .option("--fields <cols>", "Comma-separated columns to display")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    '\nExamples:\n  codeline-cli tools run --tool list_products\n  codeline-cli tools run --tool get_user --params \'{"email":"test@example.com"}\'\n  codeline-cli tools run --tool list_orders --params \'{"limit":10}\' --json',
  )
  .action(async (opts: { tool: string; params?: string; json?: boolean; format?: string; fields?: string }) => {
    try {
      const body = opts.params ? JSON.parse(opts.params) : {};
      const data = await client.post(`/${opts.tool}`, body);
      output(data, { json: opts.json, format: opts.format, fields: opts.fields?.split(",") });
    } catch (err) {
      handleError(err, opts.json);
    }
  });
