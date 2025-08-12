import { rateLimitMiddleware, webhookLimiter } from "../../src/middleware/rateLimit";
import { Request, Response, NextFunction } from "express";

describe("rateLimitMiddleware", () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let next: NextFunction;

  beforeEach(() => {
    mockReq = { headers: {}, ip: "127.0.0.1" };
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    next = jest.fn();
  });

  it("debe permitir la petición si no se excede el límite", async () => {
    jest.spyOn(webhookLimiter, "consume").mockResolvedValue({} as any);
    await rateLimitMiddleware(mockReq as any, mockRes as any, next);
    expect(next).toHaveBeenCalled();
  });

  it("debe devolver 429 si se excede el límite", async () => {
    jest.spyOn(webhookLimiter, "consume").mockRejectedValue(new Error("Rate limit exceeded"));
    await rateLimitMiddleware(mockReq as any, mockRes as any, next);
    expect(mockRes.status).toHaveBeenCalledWith(429);
    expect(mockRes.json).toHaveBeenCalledWith({
      error: "Too many webhook requests. Please try again later.",
    });
  });

  it("debe usar x-api-key si está presente", async () => {
    mockReq.headers = { "x-api-key": "abc123" };
    const spy = jest.spyOn(webhookLimiter, "consume").mockResolvedValue({} as any);

    await rateLimitMiddleware(mockReq as any, mockRes as any, next);
    expect(spy).toHaveBeenCalledWith("abc123");
  });
});
