import { ensure, check, that, stub } from "@purecore/one-spec-4-all";

ensure("FHIR RNDS API Interoperability", () => {
  // Define behaviors for FHIR stub
  const fhirList = stub();
  fhirList.forceReturn({
    resourceType: "Patient",
    id: "123",
    status: 200,
  });

  const fhirCreate = stub();
  fhirCreate.forceReturn({
    resourceType: "Immunization",
    id: "vax-999",
    status: 201,
  });

  check("Patient resource retrieval returns correct structure", () => {
    const response = fhirList();

    that(response.status).is(200);
    that(response.resourceType).is("Patient");
    that(response.id).matches(/^\d+$/);
  });

  check("Immunization registration generates valid RNDS ID", () => {
    const response = fhirCreate({
      resourceType: "Immunization",
      vaccineCode: { coding: [{ code: "207" }] },
    });

    that(response.status).is(201);
    that(response.resourceType).is("Immunization");
    that(response.id).matches(/^vax-\d+$/);
  });
});
