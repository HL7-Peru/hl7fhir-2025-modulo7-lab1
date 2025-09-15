{
    "resourceType": "Bundle",
    "id": "374099d9-a420-487f-9cea-df4be5bcce6c",
    "type": "transaction-response",
    "link": [
        {
            "relation": "self",
            "url": "https://hapi.fhir.org/baseR5"
        }
    ],
    "entry": [
        {
            "response": {
                "status": "201 Created",
                "location": "Patient/810057/_history/1",
                "etag": "1",
                "lastModified": "2025-09-15T22:15:51.258+00:00",
                "outcome": {
                    "resourceType": "OperationOutcome",
                    "text": {
                        "status": "generated",
                        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"><h1>Operation Outcome</h1><table border=\"0\"><tr><td style=\"font-weight: bold;\">INFORMATION</td><td>[]</td><td>Successfully created resource &quot;Patient/810057/_history/1&quot;. Took 14ms.</td></tr></table></div>"
                    },
                    "issue": [
                        {
                            "severity": "information",
                            "code": "informational",
                            "details": {
                                "coding": [
                                    {
                                        "system": "https://hapifhir.io/fhir/CodeSystem/hapi-fhir-storage-response-code",
                                        "code": "SUCCESSFUL_CREATE",
                                        "display": "Create succeeded."
                                    }
                                ]
                            },
                            "diagnostics": "Successfully created resource \"Patient/810057/_history/1\". Took 14ms."
                        }
                    ]
                }
            }
        },
        {
            "response": {
                "status": "201 Created",
                "location": "Encounter/810058/_history/1",
                "etag": "1",
                "lastModified": "2025-09-15T22:15:51.258+00:00",
                "outcome": {
                    "resourceType": "OperationOutcome",
                    "text": {
                        "status": "generated",
                        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"><h1>Operation Outcome</h1><table border=\"0\"><tr><td style=\"font-weight: bold;\">INFORMATION</td><td>[]</td><td>Successfully created resource &quot;Encounter/810058/_history/1&quot;. Took 1ms.</td></tr></table></div>"
                    },
                    "issue": [
                        {
                            "severity": "information",
                            "code": "informational",
                            "details": {
                                "coding": [
                                    {
                                        "system": "https://hapifhir.io/fhir/CodeSystem/hapi-fhir-storage-response-code",
                                        "code": "SUCCESSFUL_CREATE",
                                        "display": "Create succeeded."
                                    }
                                ]
                            },
                            "diagnostics": "Successfully created resource \"Encounter/810058/_history/1\". Took 1ms."
                        }
                    ]
                }
            }
        },
        {
            "response": {
                "status": "201 Created",
                "location": "Observation/810059/_history/1",
                "etag": "1",
                "lastModified": "2025-09-15T22:15:51.258+00:00",
                "outcome": {
                    "resourceType": "OperationOutcome",
                    "text": {
                        "status": "generated",
                        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"><h1>Operation Outcome</h1><table border=\"0\"><tr><td style=\"font-weight: bold;\">INFORMATION</td><td>[]</td><td>Successfully created resource &quot;Observation/810059/_history/1&quot;. Took 3ms.</td></tr></table></div>"
                    },
                    "issue": [
                        {
                            "severity": "information",
                            "code": "informational",
                            "details": {
                                "coding": [
                                    {
                                        "system": "https://hapifhir.io/fhir/CodeSystem/hapi-fhir-storage-response-code",
                                        "code": "SUCCESSFUL_CREATE",
                                        "display": "Create succeeded."
                                    }
                                ]
                            },
                            "diagnostics": "Successfully created resource \"Observation/810059/_history/1\". Took 3ms."
                        }
                    ]
                }
            }
        }
    ]
}