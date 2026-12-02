import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'comments'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.text('content').notNullable()
      table.dateTime('creation_date').notNullable()

      table.integer('user_id').unsigned().notNullable()
        .references('id').inTable('users')

      table.integer('post_id').unsigned().notNullable()
        .references('id').inTable('posts')

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
