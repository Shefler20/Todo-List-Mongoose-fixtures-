import {NextFunction, Request, RequestHandler, Response} from "express";
import {HydratedDocument} from "mongoose";
import {UserFields} from "../types";
import User from "../models/User";


export interface RequestWithUser extends Request {
    user: HydratedDocument<UserFields>;
}

const auth: RequestHandler = async (ExpressReq: Request, res: Response, next: NextFunction) => {
   try {
       const req = ExpressReq as RequestWithUser;
       const token = req.get('Authorization');
       if (!token) return res.status(401).send({message: 'No token provided'});

       const user = await User.findOne({token});

       if (!user) return res.status(401).send({message: 'No found user'});

       req.user = user;
       next();
   }catch (e) {
       next(e);
    }
};

export default auth;