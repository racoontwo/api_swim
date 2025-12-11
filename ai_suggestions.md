GPT:

Got it! You want a NestJS app that provides a REST API for basic document management (CRUD: Create, Read, Update, Delete) using PostgreSQL as the database and Drizzle ORM for database interaction. I’ll outline a clean way to do this step by step.

⸻

1. Set up the NestJS project

# Install Nest CLI if not already installed
npm i -g @nestjs/cli

# Create a new project
nest new nest-docs-api
cd nest-docs-api

Choose npm or yarn depending on your preference.

⸻

2. Install dependencies

We need Postgres, Drizzle ORM, and the NestJS modules:

npm install @nestjs/config @nestjs/typeorm pg drizzle-orm drizzle-kit
npm install --save-dev @types/node

Note: Drizzle ORM can be used without TypeORM. NestJS will integrate it directly.

⸻

3. Configure PostgreSQL connection

Create a .env file:

DATABASE_URL=postgresql://username:password@localhost:5432/mydb
PORT=3000


⸻

4. Set up Drizzle ORM

Drizzle requires you to define schema and migrations.

Create a db folder:

mkdir src/db

Create schema.ts:

import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const documents = pgTable("documents", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

Create client.ts:

import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { documents } from "./schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool);

export { documents };


⸻

5. Generate a Documents module in Nest

nest g module documents
nest g service documents
nest g controller documents


⸻

6. Implement the Service

src/documents/documents.service.ts:

import { Injectable } from '@nestjs/common';
import { db, documents } from '../db/client';
import { eq } from 'drizzle-orm';

@Injectable()
export class DocumentsService {
  async createDocument(title: string, content: string) {
    const [doc] = await db.insert(documents)
      .values({ title, content })
      .returning();
    return doc;
  }

  async getAllDocuments() {
    return db.select().from(documents);
  }

  async getDocumentById(id: number) {
    return db.select().from(documents).where(eq(documents.id, id));
  }

  async updateDocument(id: number, title: string, content: string) {
    const [doc] = await db.update(documents)
      .set({ title, content, updatedAt: new Date() })
      .where(eq(documents.id, id))
      .returning();
    return doc;
  }

  async deleteDocument(id: number) {
    const [doc] = await db.delete(documents)
      .where(eq(documents.id, id))
      .returning();
    return doc;
  }
}


⸻

7. Implement the Controller

src/documents/documents.controller.ts:

import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { DocumentsService } from './documents.service';

@Controller('documents')
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Post()
  create(@Body() body: { title: string; content: string }) {
    return this.documentsService.createDocument(body.title, body.content);
  }

  @Get()
  findAll() {
    return this.documentsService.getAllDocuments();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.documentsService.getDocumentById(Number(id));
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: { title: string; content: string }) {
    return this.documentsService.updateDocument(Number(id), body.title, body.content);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.documentsService.deleteDocument(Number(id));
  }
}


⸻

8. Integrate Module in App

src/app.module.ts:

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DocumentsModule } from './documents/documents.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), DocumentsModule],
})
export class AppModule {}


⸻

9. Run the App

npm run start:dev

Test your API endpoints with Postman or curl:
	•	POST /documents → create
	•	GET /documents → list all
	•	GET /documents/:id → get one
	•	PUT /documents/:id → update
	•	DELETE /documents/:id → delete

⸻

✅ This gives you a NestJS REST API with Postgres and Drizzle ORM for simple document CRUD operations.

⸻

If you want, I can also show a clean folder structure + DTOs + validation pipes version, which is more “Nest-like” and production-ready. This will make it easier to scale later.

Do you want me to do that?