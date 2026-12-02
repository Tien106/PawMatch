import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'appointments'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.date('date').notNullable()
      table.time('time').notNullable()
      table.string('meeting_location', 255).notNullable()
      table.string('status', 30).notNullable()

      table.integer('request_id').unsigned().notNullable()
        .references('id').inTable('requests')

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
