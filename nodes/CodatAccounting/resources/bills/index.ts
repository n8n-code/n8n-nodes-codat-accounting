import type { INodeProperties } from 'n8n-workflow';

export const billsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Bills"
					]
				}
			},
			"options": [
				{
					"name": "Get Bill Attachments",
					"value": "Get Bill Attachments",
					"action": "List bill attachments",
					"description": "Get bill attachments",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/data/bills/{{$parameter[\"billId\"]}}/attachments"
						}
					}
				},
				{
					"name": "Get Bill Attachment",
					"value": "Get Bill Attachment",
					"action": "Get bill attachment",
					"description": "Get bill attachment",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/data/bills/{{$parameter[\"billId\"]}}/attachments/{{$parameter[\"attachmentId\"]}}"
						}
					}
				},
				{
					"name": "Download Bill Attachment",
					"value": "Download Bill Attachment",
					"action": "Download bill attachment",
					"description": "Download bill attachment",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/data/bills/{{$parameter[\"billId\"]}}/attachments/{{$parameter[\"attachmentId\"]}}/download"
						}
					}
				},
				{
					"name": "Get Create Update Bills Model",
					"value": "Get Create Update Bills Model",
					"action": "Get create/update bill model",
					"description": "Get create/update bill model.\n\n > **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bills) for integrations that support creating and updating a bill.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/options/bills"
						}
					}
				},
				{
					"name": "Create Bill",
					"value": "Create Bill",
					"action": "Create bill",
					"description": "Posts a new bill to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create/update bill model](https://docs.codat.io/accounting-api#/operations/get-create-update-bills-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bills) for integrations that support creating a bill.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/push/bills"
						}
					}
				},
				{
					"name": "Delete Bill",
					"value": "Delete Bill",
					"action": "Delete bill",
					"description": "Deletes a bill from the accounting package for a given company.\n\n> **Supported Integrations**\n> \n> This functionality is currently only supported for our Oracle NetSuite and QuickBooks Online integrations. Check out our [public roadmap](https://portal.productboard.com/codat/7-public-product-roadmap/tabs/46-accounting-api) to see what we're building next, and to submit ideas for new features.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/push/bills/{{$parameter[\"billId\"]}}"
						}
					}
				},
				{
					"name": "Update Bill",
					"value": "Update Bill",
					"action": "Update bill",
					"description": "Posts an updated bill to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create/update bill model](https://docs.codat.io/accounting-api#/operations/get-create-update-bills-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bills) for integrations that support updating a bill.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/push/bills/{{$parameter[\"billId\"]}}"
						}
					}
				},
				{
					"name": "Upload Bill Attachments",
					"value": "Upload Bill Attachments",
					"action": "Upload bill attachments",
					"description": "Upload bill attachments",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/push/bills/{{$parameter[\"billId\"]}}/attachments"
						}
					}
				},
				{
					"name": "List Bills",
					"value": "List Bills",
					"action": "List bills",
					"description": "Gets the latest bills for a company, with pagination",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/data/bills"
						}
					}
				},
				{
					"name": "Get Bill",
					"value": "Get Bill",
					"action": "Get bill",
					"description": "Get bill",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/data/bills/{{$parameter[\"billId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/data/bills/{billId}/attachments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bills"
					],
					"operation": [
						"Get Bill Attachments"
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
						"Bills"
					],
					"operation": [
						"Get Bill Attachments"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/data/bills/{billId}/attachments/{attachmentId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bills"
					],
					"operation": [
						"Get Bill Attachment"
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
						"Bills"
					],
					"operation": [
						"Get Bill Attachment"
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
						"Bills"
					],
					"operation": [
						"Get Bill Attachment"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/data/bills/{billId}/attachments/{attachmentId}/download",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bills"
					],
					"operation": [
						"Download Bill Attachment"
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
						"Bills"
					],
					"operation": [
						"Download Bill Attachment"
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
						"Bills"
					],
					"operation": [
						"Download Bill Attachment"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/options/bills",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bills"
					],
					"operation": [
						"Get Create Update Bills Model"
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
						"Bills"
					],
					"operation": [
						"Get Create Update Bills Model"
					]
				}
			}
		},
		{
			"displayName": "POST /companies/{companyId}/connections/{connectionId}/push/bills",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bills"
					],
					"operation": [
						"Create Bill"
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
						"Bills"
					],
					"operation": [
						"Create Bill"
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
						"Bills"
					],
					"operation": [
						"Create Bill"
					]
				}
			}
		},
		{
			"displayName": "DELETE /companies/{companyId}/connections/{connectionId}/push/bills/{billId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bills"
					],
					"operation": [
						"Delete Bill"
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
						"Bills"
					],
					"operation": [
						"Delete Bill"
					]
				}
			}
		},
		{
			"displayName": "PUT /companies/{companyId}/connections/{connectionId}/push/bills/{billId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bills"
					],
					"operation": [
						"Update Bill"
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
						"Bills"
					],
					"operation": [
						"Update Bill"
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
						"Bills"
					],
					"operation": [
						"Update Bill"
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
						"Bills"
					],
					"operation": [
						"Update Bill"
					]
				}
			}
		},
		{
			"displayName": "POST /companies/{companyId}/connections/{connectionId}/push/bills/{billId}/attachments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bills"
					],
					"operation": [
						"Upload Bill Attachments"
					]
				}
			}
		},
		{
			"displayName": "POST /companies/{companyId}/connections/{connectionId}/push/bills/{billId}/attachments<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bills"
					],
					"operation": [
						"Upload Bill Attachments"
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
						"Bills"
					],
					"operation": [
						"Upload Bill Attachments"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/data/bills",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bills"
					],
					"operation": [
						"List Bills"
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
						"Bills"
					],
					"operation": [
						"List Bills"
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
						"Bills"
					],
					"operation": [
						"List Bills"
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
						"Bills"
					],
					"operation": [
						"List Bills"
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
						"Bills"
					],
					"operation": [
						"List Bills"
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
						"Bills"
					],
					"operation": [
						"List Bills"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/data/bills/{billId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Bills"
					],
					"operation": [
						"Get Bill"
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
						"Bills"
					],
					"operation": [
						"Get Bill"
					]
				}
			}
		},
];
