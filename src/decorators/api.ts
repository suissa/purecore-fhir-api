import { type ApiRequest, type ApiResponse } from "../../packages/apify";

export type RouteDefinition = {
  path: string;
  method: "get" | "post" | "put" | "delete";
  methodName: string;
};

export const ROUTES_KEY = Symbol("routes");

export function Get(path: string) {
  return function (target: any, propertyKey: string) {
    if (!target.constructor[ROUTES_KEY]) {
      target.constructor[ROUTES_KEY] = [];
    }
    target.constructor[ROUTES_KEY].push({
      path,
      method: "get",
      methodName: propertyKey,
    });
  };
}

export function Post(path: string) {
  return function (target: any, propertyKey: string) {
    if (!target.constructor[ROUTES_KEY]) {
      target.constructor[ROUTES_KEY] = [];
    }
    target.constructor[ROUTES_KEY].push({
      path,
      method: "post",
      methodName: propertyKey,
    });
  };
}

/**
 * Decorator to validate FHIR Resource Type in body
 */
export function ValidateFHIR(resourceType: string) {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value;
    descriptor.value = function (
      req: ApiRequest,
      res: ApiResponse,
      next: () => void
    ) {
      if (req.body?.resourceType !== resourceType) {
        return res.status(400).json({
          error: `Invalid resourceType. Expected ${resourceType}`,
        });
      }
      return originalMethod.apply(this, [req, res, next]);
    };
    return descriptor;
  };
}
