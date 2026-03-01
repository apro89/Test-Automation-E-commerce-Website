import "dotenv/config";

const BASE_URL = process.env.BASE_URL ?? "https://www.saucedemo.com";
const CI = process.env.CI === "true";
const HEADED = process.env.HEADED === "true";
const SLOW_MO = Number(process.env.SLOW_MO) || 0;

export const env = {
  BASE_URL,
  CI,
  HEADED,
  SLOW_MO,
} as const;
