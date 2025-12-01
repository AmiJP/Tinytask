import { ZodError, ZodObject  } from "zod";

import { Request, Response, NextFunction } from "express";

export const validateBody =
  (schema: ZodObject) =>
  (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const err = result.error as ZodError;
      return handleZodError(res, err);
    }
    req.body = result.data; 
    next();
  };

export const validateParams =
  (schema: ZodObject) =>
  (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.params);

    if (!result.success) {
      const err = result.error as ZodError;
      return handleZodError(res, err);
    }

    req.params = result.data as any
    next();
  };

export const validateQuery =
  (schema: ZodObject) =>
  (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.query);

    if (!result.success) {
      const err = result.error as ZodError;
      return handleZodError(res, err);
    }

    req.query = result.data as any;
    next();
  };


function handleZodError(res: Response, err: ZodError) {
  return res.status(400).json({
    success: false,
    message: "Validation error",
    errors: err.issues.map((e) => ({
      path: e.path.join("."),
      message: e.message,
      code: e.code,
    })),
  });
}
