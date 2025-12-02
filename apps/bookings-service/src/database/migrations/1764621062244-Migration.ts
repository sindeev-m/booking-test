import { MigrationInterface, QueryRunner } from 'typeorm'

export class Migration1764621062244 implements MigrationInterface {
	name = 'Migration1764621062244'

	public async up(queryRunner: QueryRunner): Promise<void> {
		const table = await queryRunner.getTable('bookings');
		if (!table) {
			await queryRunner.query(`CREATE TABLE "bookings" ("id" SERIAL NOT NULL, "event_id" integer NOT NULL, "user_id" character varying NOT NULL, "created_at" TIMESTAMP NOT NULL, CONSTRAINT "PK_49171efc69702ed84c812f33540" PRIMARY KEY ("id"))`)
		}
	}

	public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`DROP TABLE IF EXISTS "bookings" CASCADE`)
	}
}
