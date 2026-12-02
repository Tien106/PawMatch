import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'requests'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.text('message').nullable()
      table.string('status', 30).notNullable()
      table.dateTime('request_date').notNullable()
      table.dateTime('processing_date').nullable()

      table.integer('user_id').unsigned().notNullable()
        .references('id').inTable('users')

      table.integer('animal_id').unsigned().notNullable()
        .references('id').inTable('animals')

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
