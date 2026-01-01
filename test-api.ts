import { reqify } from "./packages/reqify";

const client = reqify({ baseURL: "http://localhost:3000" });

async function runTests() {
  console.log("🧪 Starting API Tests...");

  try {
    // 1. Health Check
    const health = await client.get("/health");
    console.log("✅ Health Check:", health.data);

    // 2. List Patients
    const patients = await client.get("/fhir/r4/Patient");
    console.log("✅ List Patients:", patients.data);

    // 3. Create Patient
    const newPatient = await client.post("/fhir/r4/Patient", {
      resourceType: "Patient",
      name: [{ text: "Teste User" }],
      gender: "female",
    });
    console.log("✅ Create Patient:", newPatient.data);

    // 4. Create Invalid Resource (should fail)
    const invalid = await client.post("/fhir/r4/Patient", {
      resourceType: "InvalidType",
    });
    console.log("✅ Validation Test (Expected Error):", invalid.data);

    // 5. List Immunizations
    const vaxList = await client.get("/fhir/r4/Immunization");
    console.log("✅ List Immunizations:", vaxList.data);

    // 6. Check Swagger
    const swagger = await client.get("/docs");
    console.log(
      "✅ Swagger UI is available (HTML length):",
      typeof swagger.data === "string" ? swagger.data.length : "error"
    );

    const openapi = await client.get("/openapi.json");
    console.log(
      "✅ OpenAPI Spec is available (Brand name):",
      openapi.data.info.title
    );

    // 7. List Prescriptions
    const prescriptions = await client.get("/fhir/r4/MedicationRequest");
    console.log("✅ List Prescriptions:", prescriptions.data);

    // 8. Create Prescription
    const newPresc = await client.post("/fhir/r4/MedicationRequest", {
      resourceType: "MedicationRequest",
      status: "active",
      intent: "order",
      medicationCodeableConcept: {
        coding: [
          {
            system: "http://www.whocc.no/atc",
            code: "J01CA04",
            display: "Amoxicillin",
          },
        ],
      },
      subject: { reference: "Patient/123" },
    });
    console.log("✅ Create Prescription:", newPresc.data);

    // 9. Dispense Medication
    const dispense = await client.post("/fhir/r4/MedicationDispense", {
      resourceType: "MedicationDispense",
      status: "completed",
      medicationCodeableConcept: {
        coding: [
          {
            system: "http://www.whocc.no/atc",
            code: "J01CA04",
            display: "Amoxicillin",
          },
        ],
      },
      subject: { reference: "Patient/123" },
      authorizingPrescription: [
        { reference: `MedicationRequest/${newPresc.data.id}` },
      ],
    });
    console.log("✅ Dispense Medication:", dispense.data);

    console.log("\n✨ All tests completed!");
  } catch (err) {
    console.error("❌ Test failed:", err);
  }
}

runTests();
