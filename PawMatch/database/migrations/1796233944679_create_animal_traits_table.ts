import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'animal_trait'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.integer('animal_id').unsigned().notNullable()
        .references('id').inTable('animals')

      table.integer('trait_id').unsigned().notNullable()
        .references('id').inTable('traits')

      table.primary(['animal_id', 'trait_id'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
