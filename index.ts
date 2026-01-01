import { apify } from "./packages/apify";
import { PatientController } from "./src/controllers/PatientController";
import { ImmunizationController } from "./src/controllers/ImmunizationController";
import { ROUTES_KEY, type RouteDefinition } from "./src/decorators/api";
import { PharmacyController } from "./src/controllers/PharmacyController";

const app = apify();

function registerController(controllerInstance: any) {
  const constructor = controllerInstance.constructor;
  const routes: RouteDefinition[] = constructor[ROUTES_KEY] || [];

  routes.forEach((route) => {
    (app as any)[route.method](route.path, (req: any, res: any, next: any) => {
      return controllerInstance[route.methodName](req, res, next);
    });
  });
}

// Register Controllers
registerController(new PatientController());
registerController(new ImmunizationController());
registerController(new PharmacyController());

// OpenAPI Specification
app.get("/openapi.json", async (req, res) => {
  const file = Bun.file("./openapi.json");
  const content = await file.json();
  res.json(content);
});

// Swagger Documentation
import { generateSwaggerHTML } from "./src/utils/swagger";
app.get("/docs", (req, res) => {
  res.html(generateSwaggerHTML("/openapi.json"));
});

// Health Check
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "FHIR RNDS API" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 FHIR RNDS API running at http://localhost:${PORT}`);
});
