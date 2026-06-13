# @n8n-dev/n8n-nodes-codat-accounting

![codat-accounting Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-codat-accounting.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-codat-accounting)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing codat-accounting API integrations by hand.**

Every time you connect n8n to codat-accounting, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to codat-accounting took 5 minutes, not half a day?**

This node gives you **26+ resources** out of the box: **Accounts**, **Account Transactions**, **Bank Accounts**, **Bank Account Transactions**, **Bills**, and 21 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-codat-accounting
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-codat-accounting`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **codat-accounting API** → paste your API key
3. Drag the **codat-accounting** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Accounts</b> (3 operations)</summary>

- Get create account model
- Post Create account
- Get List accounts

</details>

<details>
<summary><b>Account Transactions</b> (2 operations)</summary>

- Get List account transactions
- Get account transaction

</details>

<details>
<summary><b>Bank Accounts</b> (4 operations)</summary>

- Get List bank accounts
- Get create update bank account model
- Post Create bank account
- Put Update bank account

</details>

<details>
<summary><b>Bank Account Transactions</b> (2 operations)</summary>

- Get List bank transactions for bank account
- Get List all bank transactions

</details>

<details>
<summary><b>Bills</b> (10 operations)</summary>

- Get List bill attachments
- Get bill attachment
- Get Download bill attachment
- Get create update bill model
- Post Create bill
- Delete bill
- Put Update bill
- Post Upload bill attachments
- Get List bills
- Get bill

</details>

<details>
<summary><b>Bill Credit Notes</b> (4 operations)</summary>

- Get create update bill credit note model
- Post Create bill credit note
- Put Update bill credit note
- Get List bill credit notes

</details>

<details>
<summary><b>Bill Payments</b> (4 operations)</summary>

- Get create bill payment model
- Post Create bill payments
- Delete bill payment
- Get List bill payments

</details>

<details>
<summary><b>Credit Notes</b> (4 operations)</summary>

- Get create update credit note model
- Post Create credit note
- Put Update creditNote
- Get List credit notes

</details>

<details>
<summary><b>Customers</b> (7 operations)</summary>

- Get List customer attachments
- Get customer attachment
- Get Download customer attachment
- Get create update customer model
- Post Create customer
- Put Update customer
- Get List customers

</details>

<details>
<summary><b>Direct Costs</b> (7 operations)</summary>

- Get List direct costs
- Get List direct cost attachments
- Get direct cost attachment
- Get Download direct cost attachment
- Get create direct cost model
- Post Create direct cost
- Post Upload direct cost attachment

</details>

<details>
<summary><b>Direct Incomes</b> (7 operations)</summary>

- Get direct incomes
- Get List direct income attachments
- Get direct income attachment
- Get Download direct income attachment
- Get create direct income model
- Post Create direct income
- Post Create direct income attachment

</details>

<details>
<summary><b>Financials</b> (3 operations)</summary>

- Get balance sheet
- Get cash flow statement
- Get profit and loss

</details>

<details>
<summary><b>Company Info</b> (2 operations)</summary>

- Get company info
- Post Refresh company info

</details>

<details>
<summary><b>Invoices</b> (10 operations)</summary>

- Get invoice attachments
- Get invoice attachment
- Get Download invoice attachment
- Get create update invoice model
- Post Create invoice
- Delete invoice
- Put Update invoice
- Post Push invoice attachment
- Get List invoices
- Get invoice as PDF

</details>

<details>
<summary><b>Items</b> (3 operations)</summary>

- Get create item model
- Post Create item
- Get List items

</details>

<details>
<summary><b>Journals</b> (3 operations)</summary>

- Get create journal model
- Post Create journal
- Get List journals

</details>

<details>
<summary><b>Journal Entries</b> (4 operations)</summary>

- Get create journal entry model
- Post Create journal entry
- Delete journal entry
- Get List journal entries

</details>

<details>
<summary><b>Payments</b> (3 operations)</summary>

- Get create payment model
- Post Create payment
- Get List payments

</details>

<details>
<summary><b>Purchase Orders</b> (4 operations)</summary>

- Get create update purchase order model
- Post Create purchase order
- Put Update purchase order
- Get List purchase orders

</details>

<details>
<summary><b>Sales Orders</b> (1 operations)</summary>

- Get List sales orders

</details>

<details>
<summary><b>Suppliers</b> (7 operations)</summary>

- Get List supplier attachments
- Get supplier attachment
- Get Download supplier attachment
- Get create update supplier model
- Post Create suppliers
- Put Update supplier
- Get List suppliers

</details>

<details>
<summary><b>Tax Rates</b> (1 operations)</summary>

- Get List all tax rates

</details>

<details>
<summary><b>Tracking Categories</b> (1 operations)</summary>

- Get List tracking categories

</details>

<details>
<summary><b>Transfers</b> (3 operations)</summary>

- Get List transfers
- Get create transfer model
- Post Create transfer

</details>

<details>
<summary><b>Reports</b> (4 operations)</summary>

- Get Aged creditors report
- Get Aged creditors report available
- Get Aged debtors report
- Get Aged debtors report available

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from codat-accounting docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official codat-accounting OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **codat-accounting** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the codat-accounting API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
