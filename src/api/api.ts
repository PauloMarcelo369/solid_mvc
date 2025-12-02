import express, { Request, Response } from "express";
import { Api } from "./express/api.express";
import { injectable, inject } from "tsyringe";

@injectable()
export class ApiExpress implements Api {
  constructor(@inject("ExpressApp") readonly app?: express.Express) {}

  private getApp(): express.Express {
    if (!this.app) throw new Error("Express app não foi injetado!");
    return this.app;
  }

  public addGetRoute(
    path: string,
    handle: (req: Request, res: Response) => Promise<void>
  ) {
    this.getApp().get(path, handle);
  }

  public addPostRoute(
    path: string,
    handle: (req: Request, res: Response) => Promise<void>
  ) {
    this.getApp().post(path, handle);
  }

  public addDeleteRoute(
    path: string,
    handle: (req: Request, res: Response) => Promise<void>
  ) {
    this.getApp().delete(path, handle);
  }

  public addUpdateRoute(
    path: string,
    handle: (req: Request, res: Response) => Promise<void>
  ) {
    this.getApp().put(path, handle);
  }

  public runServer(port: number) {
    this.getApp().listen(port, () => {
      console.log(`servidor rodando na porta ${port}`);
    });
  }
}

new ApiExpress();
