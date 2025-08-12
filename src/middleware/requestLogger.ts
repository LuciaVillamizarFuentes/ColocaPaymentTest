import { logger } from "../infra/logger";

export const requestLogger = (req: any, res: any, next: any) => {
  const requestId =
    req.headers["x-request-id"] || Math.random().toString(36).substring(2, 9);
  (req as any).requestId = requestId;
  res.on("finish", () => {
    logger.info("http_request", {
      requestId,
      method: req.method,
      path: req.originalUrl,
      status: res.statusCode,
      userId: (req as any).user?.id ?? null,
    });
  });
  next();
};
