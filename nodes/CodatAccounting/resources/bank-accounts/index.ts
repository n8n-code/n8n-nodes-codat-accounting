import type { INodeProperties } from 'n8n-workflow';

export const bankAccountsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Accounts"
					]
				}
			},
			"options": [
				{
					"name": "List Bank Accounts",
					"value": "List Bank Accounts",
					"action": "List bank accounts",
					"description": "Gets the list of bank accounts for a given connection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/data/bankAccounts"
						}
					}
				},
				{
					"name": "Get Create Update Bank Accounts Model",
					"value": "Get Create Update Bank Accounts Model",
					"action": "Get create/update bank account model",
					"description": "Get create/update bank account model. Returns the expected data for the request payload.\n\nSee the examples for integration-specific indicative models.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bankAccounts) for integrations that support creating and updating bank accounts.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/options/bankAccounts"
						}
					}
				},
				{
					"name": "Create Bank Account",
					"value": "Create Bank Account",
					"action": "Create bank account",
					"description": "Posts a new bank account to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call []().\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bankAccounts) for integrations that support creating bank accounts.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/push/bankAccounts"
						}
					}
				},
				{
					"name": "Update Bank Account",
					"value": "Update Bank Account",
					"action": "Update bank account",
					"description": "Posts an updated bank account to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call []().\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bankAccounts) for integrations that support updating bank accounts.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/push/bankAccounts/{{$parameter[\"bankAccountId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/data/bankAccounts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Accounts"
					],
					"operation": [
						"List Bank Accounts"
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
						"Bank Accounts"
					],
					"operation": [
						"List Bank Accounts"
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
						"Bank Accounts"
					],
					"operation": [
						"List Bank Accounts"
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
						"Bank Accounts"
					],
					"operation": [
						"List Bank Accounts"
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
						"Bank Accounts"
					],
					"operation": [
						"List Bank Accounts"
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
						"Bank Accounts"
					],
					"operation": [
						"List Bank Accounts"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/options/bankAccounts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Accounts"
					],
					"operation": [
						"Get Create Update Bank Accounts Model"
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
						"Bank Accounts"
					],
					"operation": [
						"Get Create Update Bank Accounts Model"
					]
				}
			}
		},
		{
			"displayName": "POST /companies/{companyId}/connections/{connectionId}/push/bankAccounts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Accounts"
					],
					"operation": [
						"Create Bank Account"
					]
				}
			}
		},
		{
			"displayName": "Allow Sync On Push Complete",
			"name": "allowSyncOnPushComplete",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "allowSyncOnPushComplete",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Accounts"
					],
					"operation": [
						"Create Bank Account"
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
						"Bank Accounts"
					],
					"operation": [
						"Create Bank Account"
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
						"Bank Accounts"
					],
					"operation": [
						"Create Bank Account"
					]
				}
			}
		},
		{
			"displayName": "PUT /companies/{companyId}/connections/{connectionId}/push/bankAccounts/{bankAccountId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Accounts"
					],
					"operation": [
						"Update Bank Account"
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
						"Bank Accounts"
					],
					"operation": [
						"Update Bank Account"
					]
				}
			}
		},
		{
			"displayName": "Force Update",
			"name": "forceUpdate",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "forceUpdate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Bank Accounts"
					],
					"operation": [
						"Update Bank Account"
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
						"Bank Accounts"
					],
					"operation": [
						"Update Bank Account"
					]
				}
			}
		},
];
