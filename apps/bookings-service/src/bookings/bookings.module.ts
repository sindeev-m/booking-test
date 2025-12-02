import { Module } from '@nestjs/common'
import { BookingsController } from './bookings.controller'
import { BookingsService } from './bookings.service'
import { BookingSaga } from './saga/booking.saga'
import { DatabaseModule } from '../database/database.module'
import { EventsClientModule } from '../events-client/events-client.module'

@Module({
	imports: [
		DatabaseModule,
		EventsClientModule
	],
	controllers: [BookingsController],
	providers: [BookingsService, BookingSaga]
})
export class BookingsModule {}

