import type { INodeProperties } from 'n8n-workflow';

export const directCostsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Direct Costs"
					]
				}
			},
			"options": [
				{
					"name": "Get Direct Costs",
					"value": "Get Direct Costs",
					"action": "List direct costs",
					"description": "Gets the direct costs for the company.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/data/directCosts"
						}
					}
				},
				{
					"name": "List Direct Cost Attachments",
					"value": "List Direct Cost Attachments",
					"action": "List direct cost attachments",
					"description": "Gets all attachments for the specified direct cost for a given company.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/data/directCosts/{{$parameter[\"directCostId\"]}}/attachments"
						}
					}
				},
				{
					"name": "Get Direct Cost Attachment",
					"value": "Get Direct Cost Attachment",
					"action": "Get direct cost attachment",
					"description": "Gets the specified direct cost attachment for a given company.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/data/directCosts/{{$parameter[\"directCostId\"]}}/attachments/{{$parameter[\"attachmentId\"]}}"
						}
					}
				},
				{
					"name": "Download Direct Cost Attachment",
					"value": "Download Direct Cost Attachment",
					"action": "Download direct cost attachment",
					"description": "Downloads an attachment for the specified direct cost for a given company.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/data/directCosts/{{$parameter[\"directCostId\"]}}/attachments/{{$parameter[\"attachmentId\"]}}/download"
						}
					}
				},
				{
					"name": "Get Create Direct Costs Model",
					"value": "Get Create Direct Costs Model",
					"action": "Get create direct cost model",
					"description": "Get create direct cost model. Returns the expected data for the request payload.\n\nSee the examples for integration-specific indicative models.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=directCosts) for integrations that support creating direct costs.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/options/directCosts"
						}
					}
				},
				{
					"name": "Create Direct Cost",
					"value": "Create Direct Cost",
					"action": "Create direct cost",
					"description": "Posts a new direct cost to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create direct cost model](https://docs.codat.io/accounting-api#/operations/get-create-directCosts-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=directCosts) for integrations that support creating direct costs.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/push/directCosts"
						}
					}
				},
				{
					"name": "Upload Direct Cost Attachment",
					"value": "Upload Direct Cost Attachment",
					"action": "Upload direct cost attachment",
					"description": "Posts a new direct cost attachment for a given company.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/push/directCosts/{{$parameter[\"directCostId\"]}}/attachment"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/data/directCosts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Direct Costs"
					],
					"operation": [
						"Get Direct Costs"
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
						"Direct Costs"
					],
					"operation": [
						"Get Direct Costs"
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
						"Direct Costs"
					],
					"operation": [
						"Get Direct Costs"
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
						"Direct Costs"
					],
					"operation": [
						"Get Direct Costs"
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
						"Direct Costs"
					],
					"operation": [
						"Get Direct Costs"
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
						"Direct Costs"
					],
					"operation": [
						"Get Direct Costs"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/data/directCosts/{directCostId}/attachments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Direct Costs"
					],
					"operation": [
						"List Direct Cost Attachments"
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
						"Direct Costs"
					],
					"operation": [
						"List Direct Cost Attachments"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/data/directCosts/{directCostId}/attachments/{attachmentId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Direct Costs"
					],
					"operation": [
						"Get Direct Cost Attachment"
					]
				}
			}
		},
		{
			"displayName": "Attachment ID",
			"name": "attachmentId",
			"required": true,
			"description": "Unique identifier for an attachment",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Direct Costs"
					],
					"operation": [
						"Get Direct Cost Attachment"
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
						"Direct Costs"
					],
					"operation": [
						"Get Direct Cost Attachment"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/data/directCosts/{directCostId}/attachments/{attachmentId}/download",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Direct Costs"
					],
					"operation": [
						"Download Direct Cost Attachment"
					]
				}
			}
		},
		{
			"displayName": "Attachment ID",
			"name": "attachmentId",
			"required": true,
			"description": "Unique identifier for an attachment",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Direct Costs"
					],
					"operation": [
						"Download Direct Cost Attachment"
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
						"Direct Costs"
					],
					"operation": [
						"Download Direct Cost Attachment"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/options/directCosts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Direct Costs"
					],
					"operation": [
						"Get Create Direct Costs Model"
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
						"Direct Costs"
					],
					"operation": [
						"Get Create Direct Costs Model"
					]
				}
			}
		},
		{
			"displayName": "POST /companies/{companyId}/connections/{connectionId}/push/directCosts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Direct Costs"
					],
					"operation": [
						"Create Direct Cost"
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
						"Direct Costs"
					],
					"operation": [
						"Create Direct Cost"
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
						"Direct Costs"
					],
					"operation": [
						"Create Direct Cost"
					]
				}
			}
		},
		{
			"displayName": "POST /companies/{companyId}/connections/{connectionId}/push/directCosts/{directCostId}/attachment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Direct Costs"
					],
					"operation": [
						"Upload Direct Cost Attachment"
					]
				}
			}
		},
		{
			"displayName": "POST /companies/{companyId}/connections/{connectionId}/push/directCosts/{directCostId}/attachment<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Direct Costs"
					],
					"operation": [
						"Upload Direct Cost Attachment"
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
						"Direct Costs"
					],
					"operation": [
						"Upload Direct Cost Attachment"
					]
				}
			}
		},
];
