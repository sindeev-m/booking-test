import { Controller, Post, Body, Get, Param, HttpCode, HttpStatus, Logger } from '@nestjs/common'
import { MessagePattern, Payload, Ctx, RmqContext } from '@nestjs/microservices'
import { BookingsService } from './bookings.service'
import { ReserveBookingDto } from './dto/reserve-booking.dto'
import { BookingsResponse } from './bookings-response.interface'

@Controller('bookings')
export class BookingsController {
	private readonly logger = new Logger(BookingsController.name)
	constructor(private readonly bookingsService: BookingsService) {}

	@Post('reserve')
	@HttpCode(HttpStatus.CREATED)
	async reserve(@Body() dto: ReserveBookingDto) {
		this.logger.log(`Запрос на бронирование для пользователя ${dto.user_id} на событие ${dto.event_id}`)
		return this.bookingsService.reserveBooking(dto)
	}

	@Get('user/:userId')
	async getUserBookings(@Param('userId') userId: string) {
		return this.bookingsService.getUserBookings(userId)
	}

	@MessagePattern({ cmd: 'get_bookings_count' })
	async handleGetBookingsCount(@Payload() data: { eventId: number }, @Ctx() context: RmqContext) {
		const channel = context.getChannelRef()
		const originalMsg = context.getMessage()

		try {
			const count = await this.bookingsService.getBookingsCount(data.eventId)
			if (channel && !channel.closed) {
				channel.ack(originalMsg)
			}

			return <BookingsResponse>{
				data: count,
				error: null,
				code: HttpStatus.OK
			}
		} catch (error) {
			if (channel && !channel.closed) {
				channel.nack(originalMsg, false, false)
			}
			return <BookingsResponse>{
				data: null,
				error: error.message,
				code: error.status
			}
		}
	}
}

