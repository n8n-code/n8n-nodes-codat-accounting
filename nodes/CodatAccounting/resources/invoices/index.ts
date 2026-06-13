import type { INodeProperties } from 'n8n-workflow';

export const invoicesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					]
				}
			},
			"options": [
				{
					"name": "Get Invoice Attachments",
					"value": "Get Invoice Attachments",
					"action": "Get invoice attachments",
					"description": "Get invoice attachments",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/data/invoices/{{$parameter[\"invoiceId\"]}}/attachments"
						}
					}
				},
				{
					"name": "Get Invoice Attachment",
					"value": "Get Invoice Attachment",
					"action": "Get invoice attachment",
					"description": "Get invoice attachment",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/data/invoices/{{$parameter[\"invoiceId\"]}}/attachments/{{$parameter[\"attachmentId\"]}}"
						}
					}
				},
				{
					"name": "Download Invoice Attachment",
					"value": "Download Invoice Attachment",
					"action": "Download invoice attachment",
					"description": "Download invoice attachments",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/data/invoices/{{$parameter[\"invoiceId\"]}}/attachments/{{$parameter[\"attachmentId\"]}}/download"
						}
					}
				},
				{
					"name": "Get Create Update Invoices Model",
					"value": "Get Create Update Invoices Model",
					"action": "Get create/update invoice model",
					"description": "Get create/update invoice model. Returns the expected data for the request payload.\n\nSee the examples for integration-specific indicative models.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=invoices) for integrations that support creating and updating invoices.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/options/invoices"
						}
					}
				},
				{
					"name": "Create Invoice",
					"value": "Create Invoice",
					"action": "Create invoice",
					"description": "Posts a new invoice to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create/update invoice model](https://docs.codat.io/accounting-api#/operations/get-create-update-invoices-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=invoices) for integrations that support creating invoices.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/push/invoices"
						}
					}
				},
				{
					"name": "Delete Invoice",
					"value": "Delete Invoice",
					"action": "Delete invoice",
					"description": "Deletes an invoice from the accounting package for a given company.\n\n> **Supported Integrations**\n> \n> This functionality is currently only supported for our QuickBooks Online integration. Check out our [public roadmap](https://portal.productboard.com/codat/7-public-product-roadmap/tabs/46-accounting-api) to see what we're building next, and to submit ideas for new features.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/push/invoices/{{$parameter[\"invoiceId\"]}}"
						}
					}
				},
				{
					"name": "Update Invoice",
					"value": "Update Invoice",
					"action": "Update invoice",
					"description": "Posts an updated invoice to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create/update invoice model](https://docs.codat.io/accounting-api#/operations/get-create-update-invoices-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=invoices) for integrations that support updating invoices.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/push/invoices/{{$parameter[\"invoiceId\"]}}"
						}
					}
				},
				{
					"name": "Upload Invoice Attachment",
					"value": "Upload Invoice Attachment",
					"action": "Push invoice attachment",
					"description": "Push invoice attachment",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/connections/{{$parameter[\"connectionId\"]}}/push/invoices/{{$parameter[\"invoiceId\"]}}/attachment"
						}
					}
				},
				{
					"name": "List Invoices",
					"value": "List Invoices",
					"action": "List invoices",
					"description": "Gets the latest invoices for a company, with pagination",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/data/invoices"
						}
					}
				},
				{
					"name": "Download Invoice PDF",
					"value": "Download Invoice PDF",
					"action": "Get invoice as PDF",
					"description": "Get invoice as PDF",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/data/invoices/{{$parameter[\"invoiceId\"]}}/pdf"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/data/invoices/{invoiceId}/attachments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Get Invoice Attachments"
					]
				}
			}
		},
		{
			"displayName": "Invoice ID",
			"name": "invoiceId",
			"required": true,
			"description": "Unique identifier for an invoice",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Get Invoice Attachments"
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
						"Invoices"
					],
					"operation": [
						"Get Invoice Attachments"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/data/invoices/{invoiceId}/attachments/{attachmentId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Get Invoice Attachment"
					]
				}
			}
		},
		{
			"displayName": "Invoice ID",
			"name": "invoiceId",
			"required": true,
			"description": "Unique identifier for an invoice",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Get Invoice Attachment"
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
						"Invoices"
					],
					"operation": [
						"Get Invoice Attachment"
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
						"Invoices"
					],
					"operation": [
						"Get Invoice Attachment"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/data/invoices/{invoiceId}/attachments/{attachmentId}/download",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Download Invoice Attachment"
					]
				}
			}
		},
		{
			"displayName": "Invoice ID",
			"name": "invoiceId",
			"required": true,
			"description": "Unique identifier for an invoice",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Download Invoice Attachment"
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
						"Invoices"
					],
					"operation": [
						"Download Invoice Attachment"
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
						"Invoices"
					],
					"operation": [
						"Download Invoice Attachment"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/connections/{connectionId}/options/invoices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Get Create Update Invoices Model"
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
						"Invoices"
					],
					"operation": [
						"Get Create Update Invoices Model"
					]
				}
			}
		},
		{
			"displayName": "POST /companies/{companyId}/connections/{connectionId}/push/invoices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Create Invoice"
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
						"Invoices"
					],
					"operation": [
						"Create Invoice"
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
						"Invoices"
					],
					"operation": [
						"Create Invoice"
					]
				}
			}
		},
		{
			"displayName": "DELETE /companies/{companyId}/connections/{connectionId}/push/invoices/{invoiceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Delete Invoice"
					]
				}
			}
		},
		{
			"displayName": "Invoice ID",
			"name": "invoiceId",
			"required": true,
			"description": "Unique identifier for an invoice",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Delete Invoice"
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
						"Invoices"
					],
					"operation": [
						"Delete Invoice"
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
						"Invoices"
					],
					"operation": [
						"Delete Invoice"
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
						"Invoices"
					],
					"operation": [
						"Delete Invoice"
					]
				}
			}
		},
		{
			"displayName": "PUT /companies/{companyId}/connections/{connectionId}/push/invoices/{invoiceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Update Invoice"
					]
				}
			}
		},
		{
			"displayName": "Invoice ID",
			"name": "invoiceId",
			"required": true,
			"description": "Unique identifier for an invoice",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Update Invoice"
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
						"Invoices"
					],
					"operation": [
						"Update Invoice"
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
						"Invoices"
					],
					"operation": [
						"Update Invoice"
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
						"Invoices"
					],
					"operation": [
						"Update Invoice"
					]
				}
			}
		},
		{
			"displayName": "POST /companies/{companyId}/connections/{connectionId}/push/invoices/{invoiceId}/attachment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Upload Invoice Attachment"
					]
				}
			}
		},
		{
			"displayName": "Invoice ID",
			"name": "invoiceId",
			"required": true,
			"description": "Unique identifier for an invoice",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Upload Invoice Attachment"
					]
				}
			}
		},
		{
			"displayName": "POST /companies/{companyId}/connections/{connectionId}/push/invoices/{invoiceId}/attachment<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Upload Invoice Attachment"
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
						"Invoices"
					],
					"operation": [
						"Upload Invoice Attachment"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/data/invoices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"List Invoices"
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
						"Invoices"
					],
					"operation": [
						"List Invoices"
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
						"Invoices"
					],
					"operation": [
						"List Invoices"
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
						"Invoices"
					],
					"operation": [
						"List Invoices"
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
						"Invoices"
					],
					"operation": [
						"List Invoices"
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
						"Invoices"
					],
					"operation": [
						"List Invoices"
					]
				}
			}
		},
		{
			"displayName": "GET /companies/{companyId}/data/invoices/{invoiceId}/pdf",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Download Invoice PDF"
					]
				}
			}
		},
		{
			"displayName": "Invoice ID",
			"name": "invoiceId",
			"required": true,
			"description": "Unique identifier for an invoice",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Download Invoice PDF"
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
						"Invoices"
					],
					"operation": [
						"Download Invoice PDF"
					]
				}
			}
		},
];
