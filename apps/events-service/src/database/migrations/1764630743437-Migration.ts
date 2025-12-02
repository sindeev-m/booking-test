import { MigrationInterface, QueryRunner } from 'typeorm'

export class Migration1764630743437 implements MigrationInterface {
	name = 'Migration1764630743437'

	public async up(queryRunner: QueryRunner): Promise<void> {
		const table = await queryRunner.getTable('events'); 
		if (!table) {
			await queryRunner.query(`CREATE TABLE "events" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "total_seats" integer NOT NULL, CONSTRAINT "PK_30c2f3bbaf6d34a55f8ae6e4614" PRIMARY KEY ("id"))`)
		}
	}

	public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`DROP TABLE IF EXISTS "events" CASCADE`)
	}
}
