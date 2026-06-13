import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { accountsDescription } from './resources/accounts';
import { accountTransactionsDescription } from './resources/account-transactions';
import { bankAccountsDescription } from './resources/bank-accounts';
import { bankAccountTransactionsDescription } from './resources/bank-account-transactions';
import { billsDescription } from './resources/bills';
import { billCreditNotesDescription } from './resources/bill-credit-notes';
import { billPaymentsDescription } from './resources/bill-payments';
import { creditNotesDescription } from './resources/credit-notes';
import { customersDescription } from './resources/customers';
import { directCostsDescription } from './resources/direct-costs';
import { directIncomesDescription } from './resources/direct-incomes';
import { financialsDescription } from './resources/financials';
import { companyInfoDescription } from './resources/company-info';
import { invoicesDescription } from './resources/invoices';
import { itemsDescription } from './resources/items';
import { journalsDescription } from './resources/journals';
import { journalEntriesDescription } from './resources/journal-entries';
import { paymentsDescription } from './resources/payments';
import { purchaseOrdersDescription } from './resources/purchase-orders';
import { salesOrdersDescription } from './resources/sales-orders';
import { suppliersDescription } from './resources/suppliers';
import { taxRatesDescription } from './resources/tax-rates';
import { trackingCategoriesDescription } from './resources/tracking-categories';
import { transfersDescription } from './resources/transfers';
import { reportsDescription } from './resources/reports';

export class CodatAccounting implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Codat Accounting',
                name: 'N8nDevCodatAccounting',
                icon: { light: 'file:./codat-accounting.svg', dark: 'file:./codat-accounting.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Flexible API for normalized, aggregated accounting data from 20 integrations.',
                defaults: { name: 'Codat Accounting' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevCodatAccountingApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Accounts",
					"value": "Accounts",
					"description": "Accounts"
				},
				{
					"name": "Account Transactions",
					"value": "Account Transactions",
					"description": "Account transactions"
				},
				{
					"name": "Bank Accounts",
					"value": "Bank Accounts",
					"description": "Bank accounts"
				},
				{
					"name": "Bank Account Transactions",
					"value": "Bank Account Transactions",
					"description": "Bank transactions for bank accounts"
				},
				{
					"name": "Bills",
					"value": "Bills",
					"description": "Bills"
				},
				{
					"name": "Bill Credit Notes",
					"value": "Bill Credit Notes",
					"description": "Bill credit notes"
				},
				{
					"name": "Bill Payments",
					"value": "Bill Payments",
					"description": "Bill payments"
				},
				{
					"name": "Credit Notes",
					"value": "Credit Notes",
					"description": "Credit notes"
				},
				{
					"name": "Customers",
					"value": "Customers",
					"description": "Customers"
				},
				{
					"name": "Direct Costs",
					"value": "Direct Costs",
					"description": "Direct costs"
				},
				{
					"name": "Direct Incomes",
					"value": "Direct Incomes",
					"description": "Direct incomes"
				},
				{
					"name": "Financials",
					"value": "Financials",
					"description": "Financials"
				},
				{
					"name": "Company Info",
					"value": "Company Info",
					"description": "Company info"
				},
				{
					"name": "Invoices",
					"value": "Invoices",
					"description": "Invoices"
				},
				{
					"name": "Items",
					"value": "Items",
					"description": "Items"
				},
				{
					"name": "Journals",
					"value": "Journals",
					"description": "Journals"
				},
				{
					"name": "Journal Entries",
					"value": "Journal Entries",
					"description": "Journal entries"
				},
				{
					"name": "Payments",
					"value": "Payments",
					"description": "Payments"
				},
				{
					"name": "Purchase Orders",
					"value": "Purchase Orders",
					"description": "Purchase orders"
				},
				{
					"name": "Sales Orders",
					"value": "Sales Orders",
					"description": "Sales orders"
				},
				{
					"name": "Suppliers",
					"value": "Suppliers",
					"description": "Suppliers"
				},
				{
					"name": "Tax Rates",
					"value": "Tax Rates",
					"description": "Tax rates"
				},
				{
					"name": "Tracking Categories",
					"value": "Tracking Categories",
					"description": "Tracking categories"
				},
				{
					"name": "Transfers",
					"value": "Transfers",
					"description": "Transfers"
				},
				{
					"name": "Reports",
					"value": "Reports",
					"description": "Reports"
				}
			],
			"default": ""
		},
		...accountsDescription,
		...accountTransactionsDescription,
		...bankAccountsDescription,
		...bankAccountTransactionsDescription,
		...billsDescription,
		...billCreditNotesDescription,
		...billPaymentsDescription,
		...creditNotesDescription,
		...customersDescription,
		...directCostsDescription,
		...directIncomesDescription,
		...financialsDescription,
		...companyInfoDescription,
		...invoicesDescription,
		...itemsDescription,
		...journalsDescription,
		...journalEntriesDescription,
		...paymentsDescription,
		...purchaseOrdersDescription,
		...salesOrdersDescription,
		...suppliersDescription,
		...taxRatesDescription,
		...trackingCategoriesDescription,
		...transfersDescription,
		...reportsDescription
                ],
        };
}
