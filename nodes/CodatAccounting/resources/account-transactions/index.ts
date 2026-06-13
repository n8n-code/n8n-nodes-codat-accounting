import type { INodeProperties } from 'n8n-workflow';

export const accountTransactionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Account Transactions"
					]
				}
			},
			"options": [
				{
					"name": "List Account Transactions",
					"value": "List Account Transactions",
					"action": "List account transactions",
					"description": "Gets the account transactions for a given company.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/data/accountTransactions"
						}
					}
				},
				{
					"name": "Get Account Transaction",
					"value": "Get Account Transaction",
					"action": "Get account transaction",
					"description": "Gets the account transactions for a given company.Gets the specified account transaction for a given company and connection.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/data/accountTransactions/{{$parameter[\"accountTransactionId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/data/accountTransactions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Transactions"
					],
					"operation": [
						"List Account Transactions"
					]
				}
			}
		},
		{
			"displayName": "Company ID",
			"name": "companyId",
			"required": true,
			"default": "",
			"type": "string",
			"description": "Unique identifier for your SMB in Codat.",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Transactions"
					],
					"operation": [
						"List Account Transactions"
					]
				}
			}
		},
		{
			"displayName": "Connection ID",
			"name": "connectionId",
			"required": true,
			"default": "",
			"type": "string",
			"description": "Unique identifier for a company's data connection.",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Transactions"
					],
					"operation": [
						"List Account Transactions"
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
						"Account Transactions"
					],
					"operation": [
						"List Account Transactions"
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
						"Account Transactions"
					],
					"operation": [
						"List Account Transactions"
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
						"Account Transactions"
					],
					"operation": [
						"List Account Transactions"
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
						"Account Transactions"
					],
					"operation": [
						"List Account Transactions"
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
						"Account Transactions"
					],
					"operation": [
						"List Account Transactions"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/data/accountTransactions/{accountTransactionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Transactions"
					],
					"operation": [
						"Get Account Transaction"
					]
				}
			}
		},
		{
			"displayName": "Company ID",
			"name": "companyId",
			"required": true,
			"default": "",
			"type": "string",
			"description": "Unique identifier for your SMB in Codat.",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Transactions"
					],
					"operation": [
						"Get Account Transaction"
					]
				}
			}
		},
		{
			"displayName": "Connection ID",
			"name": "connectionId",
			"required": true,
			"default": "",
			"type": "string",
			"description": "Unique identifier for a company's data connection.",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Transactions"
					],
					"operation": [
						"Get Account Transaction"
					]
				}
			}
		},
		{
			"displayName": "Account Transaction ID",
			"name": "accountTransactionId",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Transactions"
					],
					"operation": [
						"Get Account Transaction"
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
						"Account Transactions"
					],
					"operation": [
						"Get Account Transaction"
					]
				}
			}
		},
];
