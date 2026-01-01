export type ReqifyOptions = {
  baseURL?: string;
  headers?: Record<string, string>;
};

export class Reqify {
  constructor(private options: ReqifyOptions = {}) {}

  private async request(path: string, options: RequestInit = {}) {
    const url = this.options.baseURL ? `${this.options.baseURL}${path}` : path;
    const headers = { ...this.options.headers, ...options.headers };

    try {
      const response = await fetch(url, { ...options, headers });
      const text = await response.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        data = text;
      }

      return {
        data,
        status: response.status,
        headers: response.headers,
      };
    } catch (error) {
      console.error(`Reqify Error [${options.method}] ${url}:`, error);
      throw error;
    }
  }

  get(path: string, headers?: Record<string, string>) {
    return this.request(path, { method: "GET", headers });
  }

  post(path: string, body?: any, headers?: Record<string, string>) {
    return this.request(path, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body),
    });
  }

  put(path: string, body?: any, headers?: Record<string, string>) {
    return this.request(path, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body),
    });
  }

  delete(path: string, headers?: Record<string, string>) {
    return this.request(path, { method: "DELETE", headers });
  }
}

export const reqify = (options?: ReqifyOptions) => new Reqify(options);
