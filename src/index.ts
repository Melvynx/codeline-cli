#!/usr/bin/env bun
import { Command } from "commander";
import { globalFlags } from "./lib/config.js";
import { authCommand } from "./commands/auth.js";
import { toolsResource } from "./resources/tools.js";
import { productsResource } from "./resources/products.js";
import { ordersResource } from "./resources/orders.js";
import { usersResource } from "./resources/users.js";
import { couponsResource } from "./resources/coupons.js";

const program = new Command();

program
  .name("codeline-cli")
  .description("CLI for the Codeline API - manage products, orders, users, and coupons")
  .version("0.1.0")
  .option("--json", "Output as JSON", false)
  .option("--format <fmt>", "Output format: text, json, csv, yaml", "text")
  .option("--verbose", "Enable debug logging", false)
  .option("--no-color", "Disable colored output")
  .option("--no-header", "Omit table/csv headers (for piping)")
  .hook("preAction", (_thisCmd, actionCmd) => {
    const root = actionCmd.optsWithGlobals();
    globalFlags.json = root.json ?? false;
    globalFlags.format = root.format ?? "text";
    globalFlags.verbose = root.verbose ?? false;
    globalFlags.noColor = root.color === false;
    globalFlags.noHeader = root.header === false;
  });

program.addCommand(authCommand);
program.addCommand(toolsResource);
program.addCommand(productsResource);
program.addCommand(ordersResource);
program.addCommand(usersResource);
program.addCommand(couponsResource);

program.parse();
