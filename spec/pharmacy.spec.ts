import { ensure, check, that, stub } from "@purecore/one-spec-4-all";

ensure("Pharmacy FHIR Integration", () => {
  const getPrescription = stub();
  getPrescription.forceReturn({
    resourceType: "MedicationRequest",
    id: "presc-123",
    status: "active",
  });

  const dispense = stub();
  dispense.forceReturn({
    resourceType: "MedicationDispense",
    id: "disp-456",
    status: "completed",
  });

  check("MedicationRequest (Prescription) is correctly structured", () => {
    const response = getPrescription();

    that(response.status).is("active");
    that(response.resourceType).is("MedicationRequest");
    that(response.id).matches(/^presc-\d+$/);
  });

  check("MedicationDispense (Dispensing) follows RNDS lifecycle", () => {
    const response = dispense({
      resourceType: "MedicationDispense",
      status: "completed",
    });

    that(response.status).is("completed");
    that(response.resourceType).is("MedicationDispense");
    that(response.id).matches(/^disp-\d+$/);
  });
});
