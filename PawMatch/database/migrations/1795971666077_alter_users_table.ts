import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    this.schema.alterTable(this.tableName, (table) => {
      table.string('profile_picture', 500).nullable()
      table.string('living_situation', 100).nullable()
      table.string('location', 255).nullable()
      table.text('household_information').nullable()
      table.text('pet_experience').nullable()
      table.text('preferences').nullable()
    })
  }

  async down() {
    this.schema.alterTable(this.tableName, (table) => {
      table.dropColumn('profile_picture')
      table.dropColumn('living_situation')
      table.dropColumn('location')
      table.dropColumn('household_information')
      table.dropColumn('pet_experience')
      table.dropColumn('preferences')
    })
  }
}