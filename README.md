# Purecore FHIR RNDS API ✨

Uma API state-of-the-art para comunicação com Recursos de Interoperabilidade Rápida de Saúde (FHIR R4), especificamente adaptada para a Rede Nacional de Dados em Saúde (RNDS) do Brasil.

[Link para o CHANGELOG.md](./CHANGELOG.md)

## 🚀 Como foi feito

O projeto foi construído utilizando o ecossistema **Bun** em ambiente **WSL**, seguindo os princípios de minimalismo de dependências e segurança tipada.

1.  **Arquitetura de Pacotes Internos**: Criamos as bibliotecas `@purecore/apify` e `@purecore/reqify` do zero para gerenciar rotas e requisições HTTP sem depender de pacotes externos como Express ou Axios.
2.  **Tipagem Semântica Nominal**: Todos os IDs e recursos FHIR utilizam tipos nominais (Branded Types) para garantir que um `PatientId` nunca seja confundido com um `PractitionerId` em tempo de compilação.
3.  **Documentação Swagger Integrada**: A API serve automaticamente uma interface Swagger UI em `/docs`, baseada no arquivo `openapi.json` gerado.
4.  **Programação Orientada a Decorators**: Utilizamos decorators de TypeScript para definir rotas e validações de forma declarativa, mantendo os controllers limpos e legíveis.
5.  **Conformidade RNDS**: As estruturas de dados seguem os perfis brasileiros de saúde, integrando recursos como `Patient` (Indivíduo), `Immunization` (Vacinação), `MedicationRequest` (Prescrição) e `MedicationDispense` (Dispensação).

## 🛠️ Como funciona

A API utiliza o motor de alta performance do Bun (`Bun.serve`) encapsulado pela nossa interface `apify`.

- **Decorators**: `@Get(path)` e `@Post(path)` registram as rotas automaticamente.
- **Validação**: O decorator `@ValidateFHIR(resourceType)` intercepta as requisições para garantir que o corpo da mensagem está em conformidade com o tipo de recurso esperado.
- **Nominal Typing**: `Brand<string, "PatientId">` impede erros de lógica comuns em sistemas complexos de saúde.

## 🧪 Como testar

1.  Certifique-se de ter o [Bun](https://bun.sh) instalado.
2.  Inicie o servidor:
    ```bash
    bun run index.ts
    ```
3.  Em outro terminal, execute a suíte de testes:
    ```bash
    bun run test-api.ts
    ```

## 📚 Fontes

- [Documentação Google Cloud FHIR](https://docs.cloud.google.com/healthcare-api/docs/concepts/fhir?hl=pt-br)
- [Catálogo de APIs RNDS](https://www.gov.br/conecta/catalogo/apis/rnds-rede-nacional-de-dados-em-saude)
- [HL7 FHIR R4 Specification](https://www.hl7.org/fhir/R4/)
