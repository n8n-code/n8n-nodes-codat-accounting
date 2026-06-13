import type { INodeProperties } from 'n8n-workflow';

export const financialsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Financials"
					]
				}
			},
			"options": [
				{
					"name": "Get Balance Sheet",
					"value": "Get Balance Sheet",
					"action": "Get balance sheet",
					"description": "Gets the latest balance sheet for a company.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/data/financials/balanceSheet"
						}
					}
				},
				{
					"name": "Get Cash Flow Statement",
					"value": "Get Cash Flow Statement",
					"action": "Get cash flow statement",
					"description": "Gets the latest cash flow statement for a company.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/data/financials/cashFlowStatement"
						}
					}
				},
				{
					"name": "Get Profit And Loss",
					"value": "Get Profit And Loss",
					"action": "Get profit and loss",
					"description": "Gets the latest profit and loss for a company.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/data/financials/profitAndLoss"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /companies/{companyId}/data/financials/balanceSheet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Financials"
					],
					"operation": [
						"Get Balance Sheet"
					]
				}
			}
		},
		{
			"displayName": "Period Length",
			"name": "periodLength",
			"required": true,
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "periodLength",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Financials"
					],
					"operation": [
						"Get Balance Sheet"
					]
				}
			}
		},
		{
			"displayName": "Periods To Compare",
			"name": "periodsToCompare",
			"required": true,
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "periodsToCompare",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Financials"
					],
					"operation": [
						"Get Balance Sheet"
					]
				}
			}
		},
		{
			"displayName": "Start Month",
			"name": "startMonth",
			"default": "",
			"type": "string",
			"description": "In Codat's data model, dates and times are represented using the <a class=\"external\" href=\"https://en.wikipedia.org/wiki/ISO_8601\" target=\"_blank\">ISO 8601 standard</a>. Date and time fields are formatted as strings; for example:\n\n```\n2020-10-08T22:40:50Z\n2021-01-01T00:00:00\n```\n\n\n\nWhen syncing data that contains `DateTime` fields from Codat, make sure you support the following cases when reading time information:\n\n- Coordinated Universal Time (UTC): `2021-11-15T06:00:00Z`\n- Unqualified local time: `2021-11-15T01:00:00`\n- UTC time offsets: `2021-11-15T01:00:00-05:00`\n\n> Time zones\n> \n> Not all dates from Codat will contain information about time zones.  \n> Where it is not available from the underlying platform, Codat will return these as times local to the business whose data has been synced.",
			"routing": {
				"send": {
					"type": "query",
					"property": "startMonth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Financials"
					],
					"operation": [
						"Get Balance Sheet"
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
						"Financials"
					],
					"operation": [
						"Get Balance Sheet"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/data/financials/cashFlowStatement",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Financials"
					],
					"operation": [
						"Get Cash Flow Statement"
					]
				}
			}
		},
		{
			"displayName": "Period Length",
			"name": "periodLength",
			"required": true,
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "periodLength",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Financials"
					],
					"operation": [
						"Get Cash Flow Statement"
					]
				}
			}
		},
		{
			"displayName": "Periods To Compare",
			"name": "periodsToCompare",
			"required": true,
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "periodsToCompare",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Financials"
					],
					"operation": [
						"Get Cash Flow Statement"
					]
				}
			}
		},
		{
			"displayName": "Start Month",
			"name": "startMonth",
			"default": "",
			"type": "string",
			"description": "In Codat's data model, dates and times are represented using the <a class=\"external\" href=\"https://en.wikipedia.org/wiki/ISO_8601\" target=\"_blank\">ISO 8601 standard</a>. Date and time fields are formatted as strings; for example:\n\n```\n2020-10-08T22:40:50Z\n2021-01-01T00:00:00\n```\n\n\n\nWhen syncing data that contains `DateTime` fields from Codat, make sure you support the following cases when reading time information:\n\n- Coordinated Universal Time (UTC): `2021-11-15T06:00:00Z`\n- Unqualified local time: `2021-11-15T01:00:00`\n- UTC time offsets: `2021-11-15T01:00:00-05:00`\n\n> Time zones\n> \n> Not all dates from Codat will contain information about time zones.  \n> Where it is not available from the underlying platform, Codat will return these as times local to the business whose data has been synced.",
			"routing": {
				"send": {
					"type": "query",
					"property": "startMonth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Financials"
					],
					"operation": [
						"Get Cash Flow Statement"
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
						"Financials"
					],
					"operation": [
						"Get Cash Flow Statement"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/data/financials/profitAndLoss",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Financials"
					],
					"operation": [
						"Get Profit And Loss"
					]
				}
			}
		},
		{
			"displayName": "Period Length",
			"name": "periodLength",
			"required": true,
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "periodLength",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Financials"
					],
					"operation": [
						"Get Profit And Loss"
					]
				}
			}
		},
		{
			"displayName": "Periods To Compare",
			"name": "periodsToCompare",
			"required": true,
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "periodsToCompare",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Financials"
					],
					"operation": [
						"Get Profit And Loss"
					]
				}
			}
		},
		{
			"displayName": "Start Month",
			"name": "startMonth",
			"default": "",
			"type": "string",
			"description": "In Codat's data model, dates and times are represented using the <a class=\"external\" href=\"https://en.wikipedia.org/wiki/ISO_8601\" target=\"_blank\">ISO 8601 standard</a>. Date and time fields are formatted as strings; for example:\n\n```\n2020-10-08T22:40:50Z\n2021-01-01T00:00:00\n```\n\n\n\nWhen syncing data that contains `DateTime` fields from Codat, make sure you support the following cases when reading time information:\n\n- Coordinated Universal Time (UTC): `2021-11-15T06:00:00Z`\n- Unqualified local time: `2021-11-15T01:00:00`\n- UTC time offsets: `2021-11-15T01:00:00-05:00`\n\n> Time zones\n> \n> Not all dates from Codat will contain information about time zones.  \n> Where it is not available from the underlying platform, Codat will return these as times local to the business whose data has been synced.",
			"routing": {
				"send": {
					"type": "query",
					"property": "startMonth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Financials"
					],
					"operation": [
						"Get Profit And Loss"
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
						"Financials"
					],
					"operation": [
						"Get Profit And Loss"
					]
				}
			}
		},
];
