import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'favorites'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.integer('user_id').unsigned().notNullable()
        .references('id').inTable('users')

      table.integer('animal_id').unsigned().notNullable()
        .references('id').inTable('animals')

      table.primary(['user_id', 'animal_id'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
