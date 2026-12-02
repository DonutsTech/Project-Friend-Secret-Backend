import express from 'express';
import cors from 'cors';
import { StatusCodes } from 'http-status-codes';
import { setErrors } from '../middleware/erro';
import { applyApiRouters } from '../routers';
export default class App {
  public express: express.Express;

  constructor() {
    this.express = express();
    this.middlewares();
    this.routers();
    this.notFound();
    this.errorHandler();
  }

  private middlewares(): void {
    this.express.use(express.json());
    this.express.use(express.urlencoded({ extended: true }));
    this.express.set('trust proxy', 1);
    this.express.use(cors({
      origin: '*',
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization']
    }));
  }

  private routers(): void {
    const privateRouters = express.Router();

    applyApiRouters(privateRouters);

    this.express.use('/api', privateRouters);
  }

  private errorHandler(): void {
    this.express.use(setErrors);
  }

  private notFound(): void {
    this.express.use((_req, res) => {
      res.status(StatusCodes.NOT_FOUND).json({ STATUS: StatusCodes.NOT_FOUND, MESSAGE: 'Not Found'});
    });
  }
}
