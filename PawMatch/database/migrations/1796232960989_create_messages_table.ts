import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'messages'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.text('content').notNullable()
      table.dateTime('sent_at').notNullable()
      table.boolean('reading_status').notNullable()

      table.integer('chat_id').unsigned().notNullable()
        .references('id').inTable('chats')

      table.integer('user_id').unsigned().nullable()
        .references('id').inTable('users')

      table.integer('shelter_id').unsigned().nullable()
        .references('id').inTable('shelters')

      table.check(
        '(user_id IS NOT NULL AND shelter_id IS NULL) OR (user_id IS NULL AND shelter_id IS NOT NULL)',
        [],
        'message_sender_check'
      )

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
