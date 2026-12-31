# Ubicated™ RE — Real Estate & Geo-Logistics

Variante inmobiliaria de logística para corredores y empresas de bienes raíces: ubicación georreferenciada, inventario de propiedades y seguimiento de cierre.

## Arquitectura del Ecosistema Ubicated™
- **App independiente:** lista para desplegarse en su propio proyecto Vercel y repositorio GitHub.
- **Consumo de créditos unificado:** consume `2 cr` vía `POST https://ubicated.com/api/v1/credits/consume` (`x-api-key: INTERNAL_API_KEY`).
- **Base de datos Tier 2 en AWS RDS:** plantilla lista en `infra/aws-rds.cloudformation.yaml`.
- **Waffle dinámico:** consume `GET https://ubicated.com/api/v1/apps?for=ubicated-re`.

## Herramientas complementarias recomendadas
- **SafeInver™ Vault** (https://safeinver.vercel.app/vault): KYC/KYB y cumplimiento anti-lavado obligatorio para compradores e inversionistas inmobiliarios.
- **Ubicated™ CRM** (https://ubicated.com/tools/crm): Seguimiento comercial de interesados, visitas y propuestas.
- **WrapSPV™ Builder** (https://ubicated.com/tools/spv-builder): Vehículos SPV en Perú, México y USA para co-inversión inmobiliaria.
