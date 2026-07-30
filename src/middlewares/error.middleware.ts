import express, { type Request, type Response, type NextFunction } from 'express';

export type ErrorRequestHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) => void;

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
    res.status(err.statuscode || 500).json({
        succes: false,
        message: err.message
    });
}