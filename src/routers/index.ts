import type { Router } from 'express';
import type { IRouter } from '../@types/router';
import AuthRouter from './auth';
import UserRouter from './user';
import SecretFriendRouter from './secretFriend';

const applyRouters = (router: Router, routers: IRouter[]): void => {
  routers.forEach((r) => r.create(router));
}

export const applyApiRouters = (router: Router): void => {
  const routers: IRouter[] = [
    AuthRouter,
    UserRouter,
    SecretFriendRouter,
  ];
  applyRouters(router, routers);
}
