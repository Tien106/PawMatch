import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'posts'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.text('content').notNullable()
      table.string('image_url', 500).nullable()
      table.dateTime('creation_date').notNullable()
      table.string('post_type', 50).notNullable()

      table.integer('user_id').unsigned().nullable()
        .references('id').inTable('users')

      table.integer('shelter_id').unsigned().nullable()
        .references('id').inTable('shelters')

      table.integer('animal_id').unsigned().nullable()
        .references('id').inTable('animals')

      table.check(
        '(user_id IS NOT NULL AND shelter_id IS NULL) OR (user_id IS NULL AND shelter_id IS NOT NULL)',
        [],
        'post_author_check'
      )

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
