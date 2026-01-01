# Changelog

All notable changes to this project will be documented in this file.

## [1.0.0] - 2026-01-01

### Added

- Project initialization with Git and .gitignore.
- Internal library `@purecore/apify` (Express-like interface for Bun).
- Internal library `@purecore/reqify` (Axios-like interface for Bun).
- Nominal Semantic Typing for FHIR R4 resources (Patient, Immunization, etc.).
- Resource Controllers using custom decorators (`@Get`, `@Post`, `@ValidateFHIR`).
- RNDS (Rede Nacional de Dados em Saúde) compatible resource profiles.
- OpenAPI 3.0 specification (`openapi.json`).
- Integrated Swagger UI documentation at `/docs`.
- New Pharmacy Resources: Support for `MedicationRequest` (prescriptions) and `MedicationDispense` (dispensing).
- New behavior-driven tests using `@purecore/one-spec-4-all`.
- Added npm scripts for development and testing.
- Automated API testing suite (`test-api.ts`).
- Comprehensive documentation and reports.
