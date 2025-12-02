import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { ConfigModule, ConfigService} from '@nestjs/config'
import { Booking } from './entities/booking.entity'
import path from 'path'

@Module({
	imports: [
		TypeOrmModule.forRootAsync({
			imports: [ConfigModule],
			useFactory: (configService: ConfigService) => ({
				type: 'postgres',
				host: configService.get('DB_HOST', 'localhost'),
				port: configService.get('DB_PORT', 5432),
				username: configService.get('DB_USERNAME', 'postgres'),
				password: configService.get('DB_PASSWORD', 'postgres'),
				database: configService.get('DB_DATABASE', 'booking'),
				synchronize: configService.get('DB_SYNCHRONIZE', false),
				logging: configService.get('DB_LOGGING', false),
				entities: [Booking],
				migrations: [path.join(__dirname, 'migrations', '*.{ts,js}')],
				migrationsRun: false
			}),
			inject: [ConfigService]
		}),
		TypeOrmModule.forFeature([Booking])
	],
	exports: [TypeOrmModule]
})
export class DatabaseModule {}  