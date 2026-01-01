import { Get, Post, ValidateFHIR } from "../decorators/api";
import { type ApiRequest, type ApiResponse } from "../../packages/apify";
import { type Patient, type PatientId } from "../types/fhir";

export class PatientController {
  @Get("/fhir/r4/Patient")
  async listPatients(req: ApiRequest, res: ApiResponse) {
    // Mocking RNDS list
    const patients: Patient[] = [
      {
        resourceType: "Patient",
        id: "123" as PatientId,
        name: [{ text: "João da Silva" }],
        gender: "male",
        birthDate: "1980-01-01",
      },
    ];
    res.json(patients);
  }

  @Post("/fhir/r4/Patient")
  @ValidateFHIR("Patient")
  async createPatient(req: ApiRequest, res: ApiResponse) {
    const patient = req.body as Patient;
    patient.id = Math.random().toString(36).substr(2, 9) as PatientId;
    res.status(201).json(patient);
  }
}
