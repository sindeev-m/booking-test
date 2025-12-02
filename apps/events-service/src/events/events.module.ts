import { Module } from '@nestjs/common'
import { EventsController } from './events.controller'
import { EventsService } from './events.service'
import { BookingsClientModule } from '../bookings-client/bookings-client.module'
import { DatabaseModule } from '../database/database.module'

@Module({
	imports: [
    DatabaseModule,
		BookingsClientModule
	],
	controllers: [EventsController],
	providers: [EventsService]
})
export class EventsModule {}

