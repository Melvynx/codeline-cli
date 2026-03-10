import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";

export const usersResource = new Command("users")
  .description("Manage users");

// -- LIST --
usersResource
  .command("list")
  .description("List all users")
  .option("--fields <cols>", "Comma-separated columns to display")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText("after", "\nExamples:\n  codeline-cli users list\n  codeline-cli users list --json")
  .action(async (opts: { json?: boolean; format?: string; fields?: string }) => {
    try {
      const data = await client.post("/list_users", {});
      output(data, { json: opts.json, format: opts.format, fields: opts.fields?.split(",") });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

// -- GET --
usersResource
  .command("get")
  .description("Get a specific user by ID or email")
  .requiredOption("--id <id>", "User ID or email")
  .option("--json", "Output as JSON")
  .option("--format <fmt>", "Output format: text, json, csv, yaml")
  .addHelpText(
    "after",
    '\nExamples:\n  codeline-cli users get --id abc123\n  codeline-cli users get --id "test@example.com" --json',
  )
  .action(async (opts: { id: string; json?: boolean; format?: string }) => {
    try {
      const params: Record<string, unknown> = {};
      if (opts.id.includes("@")) {
        params.email = opts.id;
      } else {
        params.userId = opts.id;
      }
      const data = await client.post("/get_user", params);
      output(data, { json: opts.json, format: opts.format });
    } catch (err) {
      handleError(err, opts.json);
    }
  });
