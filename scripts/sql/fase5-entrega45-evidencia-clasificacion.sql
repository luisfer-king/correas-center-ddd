-- Reclasificación autorizada: mantener evidencia de decisiones sin alterar datos originales.
ALTER TABLE cc_iam.evidencias_prueba RENAME TO evidencias_clasificacion;
ALTER TABLE cc_iam.evidencias_clasificacion ADD COLUMN motivo text NOT NULL DEFAULT 'Clasificación inicial provisional sustituida por autorización posterior del propietario';
