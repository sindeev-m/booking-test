import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import path from 'path'
import { BookingsController } from './bookings/bookings.controller'
import { HttpModule } from '@nestjs/axios'

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: path.resolve(process.cwd(), 'apps/api-gateway/.env')
		}),
		HttpModule
	],
	controllers: [BookingsController]
})
export class AppModule {}
