import { requestLogger } from "../middleware/requestLogger";
import { logger } from "../infra/logger";

describe("requestLogger", () => {
  let loggerSpy: jest.SpyInstance;

  beforeEach(() => {
    loggerSpy = jest.spyOn(logger, "info").mockImplementation(() => {});
  });

  afterEach(() => {
    loggerSpy.mockRestore();
  });

  it("debe loguear información de la request", () => {
    const req: any = {
      headers: {},
      method: "GET",
      originalUrl: "/test",
    };
    const res: any = {
      statusCode: 200,
      on: (event: string, cb: Function) => {
        if (event === "finish") cb();
      },
    };
    const next = jest.fn();

    requestLogger(req, res, next);

    expect(req.requestId).toBeDefined();
    expect(loggerSpy).toHaveBeenCalledWith("http_request", expect.objectContaining({
      method: "GET",
      path: "/test",
      status: 200
    }));
    expect(next).toHaveBeenCalled();
  });
});
