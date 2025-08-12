import { logger } from "../infra/logger";

describe("logger", () => {
  let spy: jest.SpyInstance;

  beforeEach(() => {
    spy = jest.spyOn(console, "log").mockImplementation(() => {});
    process.env.LOG_LEVEL = "info"; // nivel por defecto
  });

  afterEach(() => {
    spy.mockRestore();
  });

  it("debe loguear info y niveles superiores", () => {
    logger.info("mensaje info");
    expect(spy).toHaveBeenCalled();
  });

  it("no debe loguear debug si LOG_LEVEL es info", () => {
    logger.debug("mensaje debug");
    expect(spy).not.toHaveBeenCalled();
  });

  it("debe incluir el timestamp y el nivel en el log", () => {
    logger.error("mensaje error", { extra: "data" });
    const call = spy.mock.calls[0][0];
    const parsed = JSON.parse(call);
    expect(parsed).toMatchObject({
      level: "error",
      message: "mensaje error",
      extra: "data",
    });
    expect(parsed.timestamp).toBeDefined();
  });
});
