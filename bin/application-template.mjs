#!/usr/bin/env node
import { createLogger, registerHandlers, registerSignals } from "@eliware/common";
import { config } from "dotenv";
import startApplication from "../src/main.mjs";

startApplication({
  loadEnvironment: config,
  createLogger,
  registerHandlers,
  registerSignals,
});
