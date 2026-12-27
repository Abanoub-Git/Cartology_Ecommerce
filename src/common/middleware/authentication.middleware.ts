// import {Injectable,NestMiddleware,UnauthorizedException,} from "@nestjs/common";
// import type { NextFunction, Response } from "express";
// import { TokenService } from "../service/token.service.js";
// import { IAuth } from "../interface/auth.interface.js";
// import { TokenTypeEnum } from "../enum/security.enum.js";

// @Injectable()
// export class AuthenticationMiddleware implements NestMiddleware {
//     constructor(private readonly tokenService: TokenService,) {}
//     async use(req: IAuth & { tokenType: TokenTypeEnum },res: Response, next: NextFunction) {
//         try {
//             const { authorization } = req.headers;
//             if (!authorization) {
//                 throw new UnauthorizedException("Unauthorized Account");
//             }
//             const { user, payload } = await this.tokenService.decodeToken({authorization,tokenType: req.tokenType,});
//             req.user = user;
//             req.payload = payload;
//             next();
//         } catch (error) {
//             next(error);
//         }
//     }
// }


// export const preAuthMiddleware = (tokenType: TokenTypeEnum = TokenTypeEnum.ACCESS,) => {
//     return (req: Request & { tokenType: TokenTypeEnum }, res: Response, next: NextFunction,) => {
//         req.tokenType = tokenType;
//         next();
//     };
// };


//yadobk bt3mli check 3alheaders 
import { Injectable, NestMiddleware, UnauthorizedException } from "@nestjs/common";
import type { Request, Response, NextFunction } from "express";

@Injectable()
export class AuthMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction) {
        if (!req.headers.authorization) throw new UnauthorizedException();
        next();
    }
}