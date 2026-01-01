import { Get, Post, ValidateFHIR } from "../decorators/api";
import { type ApiRequest, type ApiResponse } from "../../packages/apify";
import { type Immunization, type ImmunizationId } from "../types/fhir";

export class ImmunizationController {
  @Get("/fhir/r4/Immunization")
  async listImmunizations(req: ApiRequest, res: ApiResponse) {
    const immunizations: Immunization[] = [
      {
        resourceType: "Immunization",
        id: "vax-1" as ImmunizationId,
        status: "completed",
        vaccineCode: {
          coding: [
            {
              system: "http://hl7.org/fhir/sid/cvx",
              code: "207",
              display: "COVID-19, mRNA, LNP-S, PF, 100 mcg/0.5mL dose",
            },
          ],
        },
        patient: { reference: "Patient/123" },
        occurrenceDateTime: "2021-05-20T10:00:00Z",
      },
    ];
    res.json(immunizations);
  }

  @Post("/fhir/r4/Immunization")
  @ValidateFHIR("Immunization")
  async registerVaccine(req: ApiRequest, res: ApiResponse) {
    const vax = req.body as Immunization;
    vax.id = `vax-${Math.random().toString(36).substr(2, 5)}` as ImmunizationId;
    res.status(201).json({
      message: "Immunization registered successfully in RNDS",
      resource: vax,
    });
  }
}
