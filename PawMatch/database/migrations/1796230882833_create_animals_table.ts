import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'animals'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.string('name', 100).notNullable()
      table.string('species', 50).notNullable()
      table.string('breed', 100).nullable()
      table.integer('age').nullable()
      table.string('sex', 30).nullable()
      table.string('size', 30).nullable()
      table.text('description').nullable()
      table.string('availability_status', 30).notNullable()
      table.string('publication_status', 30).notNullable()
      table.boolean('child_friendly').nullable()
      table.boolean('cat_friendly').nullable()
      table.boolean('dog_friendly').nullable()

      table.integer('shelter_id').unsigned().notNullable()
        .references('id').inTable('shelters')

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
