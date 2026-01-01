import { serve, type ServeOptions } from "bun";

export type ApiRequest = {
  originalRequest: globalThis.Request;
  params: Record<string, string>;
  query: Record<string, string>;
  body: any;
  method: string;
  url: string;
  headers: Headers;
};

export type ApiResponse = {
  status(code: number): ApiResponse;
  json(data: any): void;
  html(data: string): void;
  send(data: string | Uint8Array): void;
  header(name: string, value: string): ApiResponse;
  _status: number;
  _body: any;
  _headers: Record<string, string>;
};

export type Handler = (
  req: ApiRequest,
  res: ApiResponse,
  next: () => void
) => void | Promise<void>;

export class Apify {
  private routes: { method: string; path: string; handler: Handler }[] = [];
  private middlewares: Handler[] = [];

  use(handler: Handler): void {
    this.middlewares.push(handler);
  }

  get(path: string, handler: Handler): void {
    this.routes.push({ method: "GET", path, handler });
  }

  post(path: string, handler: Handler): void {
    this.routes.push({ method: "POST", path, handler });
  }

  put(path: string, handler: Handler): void {
    this.routes.push({ method: "PUT", path, handler });
  }

  delete(path: string, handler: Handler): void {
    this.routes.push({ method: "DELETE", path, handler });
  }

  listen(port: number, callback?: () => void): void {
    serve({
      port,
      fetch: async (request: globalThis.Request) => {
        const url = new URL(request.url);
        const method = request.method;
        const path = url.pathname;

        const res: ApiResponse = {
          _status: 200,
          _body: null,
          _headers: { "Content-Type": "application/json" },
          status(code: number) {
            this._status = code;
            return this;
          },
          header(name: string, value: string) {
            this._headers[name] = value;
            return this;
          },
          json(data: any) {
            this._headers["Content-Type"] = "application/json";
            this._body = JSON.stringify(data);
          },
          html(data: string) {
            this._headers["Content-Type"] = "text/html";
            this._body = data;
          },
          send(data: string | Uint8Array) {
            this._body = data;
          },
        };

        const apiReq: ApiRequest = {
          originalRequest: request,
          method: request.method,
          url: request.url,
          headers: request.headers,
          query: Object.fromEntries(url.searchParams),
          params: {},
          body: null,
        };

        try {
          if (method !== "GET" && method !== "HEAD") {
            const text = await request.text();
            try {
              apiReq.body = JSON.parse(text);
            } catch {
              apiReq.body = text;
            }
          }
        } catch {
          apiReq.body = null;
        }

        for (const mw of this.middlewares) {
          await mw(apiReq, res, () => {});
        }

        const route = this.routes.find(
          (r) => r.method === method && r.path === path
        );

        if (route) {
          await route.handler(apiReq, res, () => {});
          return new globalThis.Response(res._body, {
            status: res._status,
            headers: res._headers,
          });
        }

        return new globalThis.Response(JSON.stringify({ error: "Not Found" }), {
          status: 404,
          headers: { "Content-Type": "application/json" },
        });
      },
    });
    if (callback) callback();
  }
}

export const apify = () => new Apify();
