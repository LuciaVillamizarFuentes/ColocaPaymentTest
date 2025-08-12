export type LogLevel = "debug" | "info" | "warn" | "error";

const LEVELS: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

const current = (process.env.LOG_LEVEL || "info") as LogLevel;

const shouldLog = (level: LogLevel) => LEVELS[level] >= LEVELS[current];

export const logger = {
  debug: (msg: string, meta?: any) =>
    shouldLog("debug") &&
    console.log(
      JSON.stringify({
        timestamp: new Date().toISOString(),
        level: "debug",
        message: msg,
        ...meta,
      })
    ),
  info: (msg: string, meta?: any) =>
    shouldLog("info") &&
    console.log(
      JSON.stringify({
        timestamp: new Date().toISOString(),
        level: "info",
        message: msg,
        ...meta,
      })
    ),
  warn: (msg: string, meta?: any) =>
    shouldLog("warn") &&
    console.log(
      JSON.stringify({
        timestamp: new Date().toISOString(),
        level: "warn",
        message: msg,
        ...meta,
      })
    ),
  error: (msg: string, meta?: any) =>
    shouldLog("error") &&
    console.log(
      JSON.stringify({
        timestamp: new Date().toISOString(),
        level: "error",
        message: msg,
        ...meta,
      })
    ),
};
