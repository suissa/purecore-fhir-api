import { Get, Post, ValidateFHIR } from "../decorators/api";
import type { ApiRequest, ApiResponse } from "../../packages/apify";
import type { MedicationRequest, MedicationDispense } from "../types/fhir";

export class PharmacyController {
  private prescriptions: MedicationRequest[] = [
    {
      resourceType: "MedicationRequest",
      id: "presc-1" as any,
      status: "active",
      intent: "order",
      medicationCodeableConcept: {
        coding: [
          {
            system: "http://www.whocc.no/atc",
            code: "N02BE01",
            display: "Paracetamol",
          },
        ],
      },
      subject: { reference: "Patient/123" },
      authoredOn: "2026-01-01T10:00:00Z",
    },
  ];

  private dispenses: MedicationDispense[] = [];

  @Get("/fhir/r4/MedicationRequest")
  listPrescriptions(req: ApiRequest, res: ApiResponse) {
    res.json(this.prescriptions);
  }

  @Post("/fhir/r4/MedicationRequest")
  @ValidateFHIR("MedicationRequest")
  createPrescription(req: ApiRequest, res: ApiResponse) {
    const newPrescription = {
      ...req.body,
      id: Math.random().toString(36).substring(7),
    };
    this.prescriptions.push(newPrescription);
    res.status(201).json(newPrescription);
  }

  @Get("/fhir/r4/MedicationDispense")
  listDispenses(req: ApiRequest, res: ApiResponse) {
    res.json(this.dispenses);
  }

  @Post("/fhir/r4/MedicationDispense")
  @ValidateFHIR("MedicationDispense")
  dispenseMedication(req: ApiRequest, res: ApiResponse) {
    const newDispense = {
      ...req.body,
      id: "disp-" + Math.random().toString(36).substring(7),
    };
    this.dispenses.push(newDispense);
    res.status(201).json(newDispense);
  }
}
