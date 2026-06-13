import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class CodatAccountingApi implements ICredentialType {
        name = 'N8nDevCodatAccountingApi';

        displayName = 'Codat Accounting API';

        icon: Icon = { light: 'file:../nodes/CodatAccounting/codat-accounting.svg', dark: 'file:../nodes/CodatAccounting/codat-accounting.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.codat.io',
                        required: true,
                        placeholder: 'https://api.codat.io',
                        description: 'The base URL of your Codat Accounting API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
