import type { INodeProperties } from 'n8n-workflow';

export const companyInfoDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Company Info"
					]
				}
			},
			"options": [
				{
					"name": "Get Company Info",
					"value": "Get Company Info",
					"action": "Get company info",
					"description": "Gets the latest basic info for a company.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/data/info"
						}
					}
				},
				{
					"name": "Post Sync Info",
					"value": "Post Sync Info",
					"action": "Refresh company info",
					"description": "Initiates the process of synchronising basic info for a company",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/companies/{{$parameter[\"companyId\"]}}/data/info"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /companies/{companyId}/data/info",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Company Info"
					],
					"operation": [
						"Get Company Info"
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
						"Company Info"
					],
					"operation": [
						"Get Company Info"
					]
				}
			}
		},
		{
			"displayName": "POST /companies/{companyId}/data/info",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Company Info"
					],
					"operation": [
						"Post Sync Info"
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
						"Company Info"
					],
					"operation": [
						"Post Sync Info"
					]
				}
			}
		},
];
