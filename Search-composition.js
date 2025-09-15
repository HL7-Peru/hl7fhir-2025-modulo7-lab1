https://hapi.fhir.org/baseR5/Composition/810061

{
    "resourceType": "Composition",
    "id": "810061",
    "meta": {
        "versionId": "1",
        "lastUpdated": "2025-09-15T22:25:38.110+00:00",
        "source": "#jy5NRwFJFWUidxBO"
    },
    "status": "final",
    "type": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "34133-9",
                "display": "Summary of episode note"
            }
        ]
    },
    "subject": [
        {
            "reference": "Patient/810057"
        }
    ],
    "encounter": {
        "reference": "Encounter/810058"
    },
    "date": "2025-09-11T10:00:00Z",
    "author": [
        {
            "reference": "Practitioner/810060",
            "display": "Dr. Luis Mas"
        }
    ],
    "title": "Resumen de consulta ambulatoria",
    "section": [
        {
            "title": "Notas clínicas",
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Paciente refiere dolor lumbar agudo. Se indica reposo y control en 7 días.</div>"
            }
        },
        {
            "title": "Observaciones",
            "entry": [
                {
                    "reference": "Observation/810059",
                    "display": "Peso corporal 65 kg"
                }
            ]
        }
    ]
}