import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import path from 'path'
import { DatabaseModule } from './database/database.module'
import { BookingsController } from './bookings/bookings.controller'
import { BookingsModule } from './bookings/bookings.module'
import { EventsClientModule } from './events-client/events-client.module'

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: path.resolve(process.cwd(), 'apps/bookings-service/.env')
		}),
        DatabaseModule,
		BookingsModule
	]
})
export class AppModule {}