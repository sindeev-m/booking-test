
import { MigrationInterface, QueryRunner } from 'typeorm'

export class Migration1764630743438 implements MigrationInterface {
	name = 'Migration1764630743438'

	public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`INSERT INTO "events" ("name", "total_seats") VALUES ('Test Event Max 3', 3)`)
	}

	public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`DELETE FROM "events" WHERE id=1`)
	}
}
