import type { Request, Response, NextFunction } from "express";

export function errorMiddleware(err: any, req: Request, res: Response, next: NextFunction) {
  console.error("❌ Error:", err);

  const status = Number(err?.statusCode ?? 500);

  res.status(status).json({
    ok: false,
    error: {
      code: err?.code ?? "INTERNAL_ERROR",
      message: err?.message ?? "Something went wrong",
    },
  });
}
