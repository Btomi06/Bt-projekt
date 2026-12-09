import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	name: text('name').notNull(),
	email: text('email').notNull().unique(),
	passwordHash: text('password_hash'), // Google belépésnél null
	provider: text('provider').notNull().default('local'), // 'local' | 'google'
	googleId: text('google_id').unique(),
	createdAt: text('created_at').notNull()
});