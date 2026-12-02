import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'verifications'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.string('type', 50).notNullable()
      table.string('status', 30).notNullable()
      table.dateTime('review_date').nullable()
      table.dateTime('submission_date').nullable()
      table.string('proof_url', 500).nullable()

      table.integer('user_id').unsigned().nullable().unique()
        .references('id').inTable('users')

      table.integer('shelter_id').unsigned().nullable().unique()
        .references('id').inTable('shelters')

      table.check(
        '(user_id IS NOT NULL AND shelter_id IS NULL) OR (user_id IS NULL AND shelter_id IS NOT NULL)',
        [],
        'verification_owner_check'
      )

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}