
import { Request, Response, NextFunction } from "express";

export function errorHandler(req:Request,res:Response,next:NextFunction,err:any) {
    res.status(500).send({
        message: err.message,
        success: false
    })

}