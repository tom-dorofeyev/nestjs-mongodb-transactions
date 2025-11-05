# NestJS MongoDB Transactions

NestJS implementation of two-phase commit transactions with MongoDB. This project is a TypeScript/NestJS port of the original C# .NET implementation.

## Overview

This project demonstrates how to implement two-phase commit transactions with MongoDB using the NestJS framework. It uses the Command pattern to handle transactional operations with commit and rollback support.

## Architecture

The project follows a clean architecture with the following components:

### Core Patterns

- **Command Pattern**: All operations are encapsulated as commands that implement `ICommand`
- **Command Processor**: Each command has a corresponding processor that implements `ICommandProcessor` with `process()` and `rollBack()` methods
- **Transaction Service**: Manages transaction lifecycle (init, commit, rollback)
- **Two-Phase Commit**: Ensures data consistency across multiple operations

### Directory Structure

```
src/
├── commands/           # Command pattern interfaces and enums
│   ├── command.interface.ts
│   ├── command-processor.interface.ts
│   └── command-operator.enum.ts
├── transactions/       # Transaction management
│   ├── transaction.schema.ts
│   ├── transaction-status.enum.ts
│   ├── transactions.service.ts
│   └── transactions.module.ts
├── products/          # Product domain
│   ├── product.schema.ts
│   ├── ordered-product.dto.ts
│   ├── update-product-quantity.command.ts
│   ├── update-product-quantity.processor.ts
│   └── products.module.ts
├── orders/            # Order domain
│   ├── order.schema.ts
│   ├── order-status.enum.ts
│   ├── create-order.command.ts
│   ├── create-order.processor.ts
│   ├── orders.service.ts
│   └── orders.module.ts
├── database/          # Database initialization
│   └── database-initializer.service.ts
├── common/            # Shared base classes
│   └── entity.base.ts
├── app.module.ts      # Main application module
└── main.ts            # Application entry point
```

## Key Components

### Transaction Flow

1. **Init Transaction**: Create a new transaction with a list of commands
2. **Commit Transaction**: Execute all commands in sequence
3. **Rollback Transaction**: Revert all changes if any command fails

### Commands

- **CreateOrderCommand**: Creates a new order
- **UpdateProductQuantityCommand**: Updates product inventory

### Command Processors

Each command processor implements:
- `canProcess(command)`: Check if processor can handle the command
- `process(command, transaction)`: Execute the command
- `rollBack(command, transaction)`: Revert the command changes

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## Installation

```bash
# Install dependencies
npm install
```

## Configuration

Create a `.env` file in the root directory:

```bash
MONGODB_URI=mongodb://localhost:27017/transactions
```

## Running the Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

## How It Works

The application demonstrates a complete order creation flow with transaction support:

1. **Database Initialization**: Creates sample products in the database
2. **Demo Order**: Executes a demo order that:
   - Creates an order with multiple products
   - Updates product inventory quantities
   - All operations are wrapped in a transaction
   - If any operation fails, all changes are rolled back

### Example Flow

```typescript
// 1. Create commands for the transaction
const commands = [
  new CreateOrderCommand({ customerId, products }),
  new UpdateProductQuantityCommand({ product, value: -1 }),
  // ... more commands
];

// 2. Initialize transaction
const transaction = await transactionsService.initTransaction(commands);

// 3. Commit or rollback
try {
  await transactionsService.commitTransaction(transaction);
} catch (error) {
  await transactionsService.rollBackTransaction(transaction);
}
```

## Key Features

- Two-phase commit transaction support
- Command pattern for operation encapsulation
- Automatic rollback on failure
- Transaction history tracking
- MongoDB native operations
- Clean architecture with separation of concerns
- NestJS dependency injection
- TypeScript type safety

## Transaction States

- **Pending**: Transaction created but not processed
- **Completed**: Transaction successfully committed
- **RolledBack**: Transaction reverted due to failure
- **Error**: Transaction encountered an error

## Command Operators

- **Add**: Increment/decrement values
- **SetValue**: Set specific values
- **Delete**: Delete operations
- **CreateNew**: Create new entities

## Related Resources

This project is based on the original C# implementation and the related blog post:

https://coding4dummies.net/two-phase-commit-transactions-with-mongodb-net-core-85a4c2d36793

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## License

MIT
