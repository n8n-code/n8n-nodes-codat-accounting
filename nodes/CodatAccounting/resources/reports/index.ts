import type { INodeProperties } from 'n8n-workflow';

export const reportsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					]
				}
			},
			"options": [
				{
					"name": "Get Aged Creditors Report",
					"value": "Get Aged Creditors Report",
					"action": "Aged creditors report",
					"description": "Returns aged creditors report for company that shows the total balance owed by a business to its suppliers over time.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/reports/agedCreditor"
						}
					}
				},
				{
					"name": "Is Aged Creditors Report Available",
					"value": "Is Aged Creditors Report Available",
					"action": "Aged creditors report available",
					"description": "Indicates whether the aged creditor report is available for the company.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/reports/agedCreditor/available"
						}
					}
				},
				{
					"name": "Get Aged Debtors Report",
					"value": "Get Aged Debtors Report",
					"action": "Aged debtors report",
					"description": "Returns aged debtors report for company that shows the total outstanding balance due from customers to the business over time.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/reports/agedDebtor"
						}
					}
				},
				{
					"name": "Is Aged Debtor Report Available",
					"value": "Is Aged Debtor Report Available",
					"action": "Aged debtors report available",
					"description": "Indicates whether the aged debtor report is available for the company.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/reports/agedDebtor/available"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /companies/{companyId}/reports/agedCreditor",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Aged Creditors Report"
					]
				}
			}
		},
		{
			"displayName": "Report Date",
			"name": "reportDate",
			"description": "Date the report is generated up to.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "reportDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Aged Creditors Report"
					]
				}
			}
		},
		{
			"displayName": "Number Of Periods",
			"name": "numberOfPeriods",
			"description": "Number of periods to include in the report.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "numberOfPeriods",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Aged Creditors Report"
					]
				}
			}
		},
		{
			"displayName": "Period Length Days",
			"name": "periodLengthDays",
			"description": "The length of period in days.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "periodLengthDays",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Aged Creditors Report"
					]
				}
			}
		},
		{
			"displayName": "Auth Header API Key",
			"name": "security_auth_header",
			"type": "string",
			"default": "",
			"description": "The word \"Basic\" followed by a space and your API Key, base64 encoded, which can be found [here](https://app.codat.io/developers/api-keys)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Aged Creditors Report"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/reports/agedCreditor/available",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Is Aged Creditors Report Available"
					]
				}
			}
		},
		{
			"displayName": "Auth Header API Key",
			"name": "security_auth_header",
			"type": "string",
			"default": "",
			"description": "The word \"Basic\" followed by a space and your API Key, base64 encoded, which can be found [here](https://app.codat.io/developers/api-keys)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Is Aged Creditors Report Available"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/reports/agedDebtor",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Aged Debtors Report"
					]
				}
			}
		},
		{
			"displayName": "Report Date",
			"name": "reportDate",
			"description": "Date the report is generated up to.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "reportDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Aged Debtors Report"
					]
				}
			}
		},
		{
			"displayName": "Number Of Periods",
			"name": "numberOfPeriods",
			"description": "Number of periods to include in the report.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "numberOfPeriods",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Aged Debtors Report"
					]
				}
			}
		},
		{
			"displayName": "Period Length Days",
			"name": "periodLengthDays",
			"description": "The length of period in days.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "periodLengthDays",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Aged Debtors Report"
					]
				}
			}
		},
		{
			"displayName": "Auth Header API Key",
			"name": "security_auth_header",
			"type": "string",
			"default": "",
			"description": "The word \"Basic\" followed by a space and your API Key, base64 encoded, which can be found [here](https://app.codat.io/developers/api-keys)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Get Aged Debtors Report"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/reports/agedDebtor/available",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Is Aged Debtor Report Available"
					]
				}
			}
		},
		{
			"displayName": "Auth Header API Key",
			"name": "security_auth_header",
			"type": "string",
			"default": "",
			"description": "The word \"Basic\" followed by a space and your API Key, base64 encoded, which can be found [here](https://app.codat.io/developers/api-keys)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Reports"
					],
					"operation": [
						"Is Aged Debtor Report Available"
					]
				}
			}
		},
];
