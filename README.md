# NestJS MongoDB Transactions

A reusable implementation of two-phase commit transactions for MongoDB using NestJS and the Command pattern. Port of the original [C# .NET implementation](https://coding4dummies.net/two-phase-commit-transactions-with-mongodb-net-core-85a4c2d36793).

## What is this?

This package provides a generic, reusable transaction system that ensures data consistency across multiple MongoDB operations. If any operation fails, all changes are automatically rolled back.

## Quick Start

```bash
npm install
MONGODB_URI=mongodb://localhost:27017/transactions npm run dev
```

## Usage

```typescript
// 1. Create commands for your operations
const commands = [
  new CreateOrderCommand({ customerId, products }),
  new UpdateProductQuantityCommand({ productId, value: -1 }),
];

// 2. Initialize and commit transaction
const transaction = await transactionsService.initTransaction(commands);

try {
  await transactionsService.commitTransaction(transaction);
} catch (error) {
  await transactionsService.rollBackTransaction(transaction);
}
```

## How it Works

Each operation implements the Command pattern with:
- `process()`: Execute the operation
- `rollBack()`: Revert the operation

The transaction service coordinates all commands, ensuring either all succeed or all are rolled back.

## Features

- Two-phase commit pattern
- Automatic rollback on failure
- Transaction history tracking
- Fully typed with TypeScript
- Generic and reusable

## Example Implementation

The included demo shows an order creation flow that:
- Creates an order with multiple products
- Updates product inventory quantities
- Rolls back all changes if any step fails

## License

MIT
