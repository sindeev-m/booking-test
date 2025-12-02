import { MigrationInterface, QueryRunner } from 'typeorm'

export class AddUniqueIndexBooking1764621062245 implements MigrationInterface {
	name = 'AddUniqueIndexBooking1764621062245'

	public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(
			`CREATE UNIQUE INDEX "IDX_booking_event_user" ON "bookings" ("event_id", "user_id")`
		)
	}

	public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`DROP INDEX "IDX_booking_event_user"`)
	}
}
