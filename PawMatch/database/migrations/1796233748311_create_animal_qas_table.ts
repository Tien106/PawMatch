import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'animal_qa'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.text('question_text').notNullable()
      table.text('answer_text').nullable()
      table.dateTime('question_date').notNullable()
      table.dateTime('answer_date').nullable()

      table.integer('user_id').unsigned().notNullable()
        .references('id').inTable('users')

      table.integer('shelter_id').unsigned().nullable()
        .references('id').inTable('shelters')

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
