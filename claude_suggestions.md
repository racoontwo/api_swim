I'll walk you through creating a NestJS REST API with PostgreSQL and Drizzle ORM for document CRUD operations.

## Setup Steps

### 1. Initialize the Project

```bash
npm i -g @nestjs/cli
nest new document-api
cd document-api
```

### 2. Install Dependencies

```bash
npm install drizzle-orm postgres
npm install -D drizzle-kit @types/node
```

### 3. Project Structure

Create the following structure:

```
src/
├── database/
│   ├── schema.ts
│   ├── database.module.ts
│   └── drizzle.service.ts
├── documents/
│   ├── documents.controller.ts
│   ├── documents.service.ts
│   ├── documents.module.ts
│   └── dto/
│       ├── create-document.dto.ts
│       └── update-document.dto.ts
├── app.module.ts
└── main.ts
```

### 4. Configure Database Schema

**src/database/schema.ts**
```typescript
import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const documents = pgTable('documents', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  content: text('content').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export type Document = typeof documents.$inferSelect;
export type NewDocument = typeof documents.$inferInsert;
```

### 5. Create Drizzle Service

**src/database/drizzle.service.ts**
```typescript
import { Injectable, OnModuleInit } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

@Injectable()
export class DrizzleService implements OnModuleInit {
  public db: ReturnType<typeof drizzle<typeof schema>>;
  private client: ReturnType<typeof postgres>;

  async onModuleInit() {
    this.client = postgres(process.env.DATABASE_URL);
    this.db = drizzle(this.client, { schema });
  }
}
```

**src/database/database.module.ts**
```typescript
import { Module, Global } from '@nestjs/common';
import { DrizzleService } from './drizzle.service';

@Global()
@Module({
  providers: [DrizzleService],
  exports: [DrizzleService],
})
export class DatabaseModule {}
```

### 6. Create DTOs

**src/documents/dto/create-document.dto.ts**
```typescript
import { IsString, IsNotEmpty } from 'class-validator';

export class CreateDocumentDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  content: string;
}
```

**src/documents/dto/update-document.dto.ts**
```typescript
import { IsString, IsOptional } from 'class-validator';

export class UpdateDocumentDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  content?: string;
}
```

### 7. Create Documents Service

**src/documents/documents.service.ts**
```typescript
import { Injectable, NotFoundException } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { DrizzleService } from '../database/drizzle.service';
import { documents } from '../database/schema';
import { CreateDocumentDto } from './dto/create-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';

@Injectable()
export class DocumentsService {
  constructor(private drizzle: DrizzleService) {}

  async create(createDocumentDto: CreateDocumentDto) {
    const [document] = await this.drizzle.db
      .insert(documents)
      .values(createDocumentDto)
      .returning();
    return document;
  }

  async findAll() {
    return this.drizzle.db.select().from(documents);
  }

  async findOne(id: number) {
    const [document] = await this.drizzle.db
      .select()
      .from(documents)
      .where(eq(documents.id, id));
    
    if (!document) {
      throw new NotFoundException(`Document with ID ${id} not found`);
    }
    return document;
  }

  async update(id: number, updateDocumentDto: UpdateDocumentDto) {
    const [updated] = await this.drizzle.db
      .update(documents)
      .set({ ...updateDocumentDto, updatedAt: new Date() })
      .where(eq(documents.id, id))
      .returning();
    
    if (!updated) {
      throw new NotFoundException(`Document with ID ${id} not found`);
    }
    return updated;
  }

  async remove(id: number) {
    const [deleted] = await this.drizzle.db
      .delete(documents)
      .where(eq(documents.id, id))
      .returning();
    
    if (!deleted) {
      throw new NotFoundException(`Document with ID ${id} not found`);
    }
    return deleted;
  }
}
```

### 8. Create Controller

**src/documents/documents.controller.ts**
```typescript
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { DocumentsService } from './documents.service';
import { CreateDocumentDto } from './dto/create-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';

@Controller('documents')
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Post()
  create(@Body() createDocumentDto: CreateDocumentDto) {
    return this.documentsService.create(createDocumentDto);
  }

  @Get()
  findAll() {
    return this.documentsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.documentsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDocumentDto: UpdateDocumentDto,
  ) {
    return this.documentsService.update(id, updateDocumentDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.documentsService.remove(id);
  }
}
```

### 9. Create Documents Module

**src/documents/documents.module.ts**
```typescript
import { Module } from '@nestjs/common';
import { DocumentsService } from './documents.service';
import { DocumentsController } from './documents.controller';

@Module({
  controllers: [DocumentsController],
  providers: [DocumentsService],
})
export class DocumentsModule {}
```

### 10. Update App Module

**src/app.module.ts**
```typescript
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { DocumentsModule } from './documents/documents.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    DocumentsModule,
  ],
})
export class AppModule {}
```

### 11. Configure Drizzle Kit

**drizzle.config.ts** (in root)
```typescript
import type { Config } from 'drizzle-kit';

export default {
  schema: './src/database/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
} satisfies Config;
```

### 12. Environment Variables

**.env**
```
DATABASE_URL=postgresql://user:password@localhost:5432/documents_db
PORT=3000
```

### 13. Run Migrations

```bash
# Generate migration
npx drizzle-kit generate

# Run migration
npx drizzle-kit migrate
```

### 14. Start the App

```bash
npm run start:dev
```

## API Endpoints

- `POST /documents` - Create document
- `GET /documents` - Get all documents
- `GET /documents/:id` - Get single document
- `PATCH /documents/:id` - Update document
- `DELETE /documents/:id` - Delete document

This gives you a fully functional REST API with type-safe database operations using Drizzle ORM!