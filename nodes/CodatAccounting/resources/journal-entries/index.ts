import type { INodeProperties } from 'n8n-workflow';

export const journalEntriesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Journal Entries"
					]
				}
			},
			"options": [
				{
					"name": "Get Create Journal Entries Model",
					"value": "Get Create Journal Entries Model",
					"action": "Get create journal entry model",
					"description": "Get create journal entry model. Returns the expected data for the request payload.\n\nSee the examples for integration-specific indicative models.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=journalEntries) for integrations that support creating journal entries.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/options/journalEntries"
						}
					}
				},
				{
					"name": "Create Journal Entry",
					"value": "Create Journal Entry",
					"action": "Create journal entry",
					"description": "Posts a new journalEntry to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create journal entry model](https://docs.codat.io/accounting-api#/operations/get-create-journalEntries-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=journalEntries) for integrations that support creating journal entries.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/push/journalEntries"
						}
					}
				},
				{
					"name": "Delete Journal Entry",
					"value": "Delete Journal Entry",
					"action": "Delete journal entry",
					"description": "Deletes a journal entry from the accounting package for a given company.\n\n> **Supported Integrations**\n> \n> This functionality is currently only supported for our QuickBooks Online integration. Check out our [public roadmap](https://portal.productboard.com/codat/7-public-product-roadmap/tabs/46-accounting-api) to see what we're building next, and to submit ideas for new features.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/push/journalEntries/{{$parameter[\"journalEntryId\"]}}"
						}
					}
				},
				{
					"name": "List Journal Entries",
					"value": "List Journal Entries",
					"action": "List journal entries",
					"description": "Gets the latest journal entries for a company, with pagination",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/data/journalEntries"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/options/journalEntries",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Journal Entries"
					],
					"operation": [
						"Get Create Journal Entries Model"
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
						"Journal Entries"
					],
					"operation": [
						"Get Create Journal Entries Model"
					]
				}
			}
		},
		{
			"displayName": "POST /companies/{companyId}/connections/{connectionId}/push/journalEntries",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Journal Entries"
					],
					"operation": [
						"Create Journal Entry"
					]
				}
			}
		},
		{
			"displayName": "Timeout In Minutes",
			"name": "timeoutInMinutes",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "timeoutInMinutes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Journal Entries"
					],
					"operation": [
						"Create Journal Entry"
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
						"Journal Entries"
					],
					"operation": [
						"Create Journal Entry"
					]
				}
			}
		},
		{
			"displayName": "DELETE /companies/{companyId}/connections/{connectionId}/push/journalEntries/{journalEntryId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Journal Entries"
					],
					"operation": [
						"Delete Journal Entry"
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
						"Journal Entries"
					],
					"operation": [
						"Delete Journal Entry"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/data/journalEntries",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Journal Entries"
					],
					"operation": [
						"List Journal Entries"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"required": true,
			"description": "Page number. [Read more](https://docs.codat.io/using-the-api/paging).",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Journal Entries"
					],
					"operation": [
						"List Journal Entries"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Number of records to return in a page. [Read more](https://docs.codat.io/using-the-api/paging).",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Journal Entries"
					],
					"operation": [
						"List Journal Entries"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"description": "Codat query string. [Read more](https://docs.codat.io/using-the-api/querying).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Journal Entries"
					],
					"operation": [
						"List Journal Entries"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "orderBy",
			"description": "Field to order results by. [Read more](https://docs.codat.io/using-the-api/ordering-results).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Journal Entries"
					],
					"operation": [
						"List Journal Entries"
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
						"Journal Entries"
					],
					"operation": [
						"List Journal Entries"
					]
				}
			}
		},
];
