import { Injectable, ConflictException, Logger } from '@nestjs/common'
import { ReserveBookingDto } from './dto/reserve-booking.dto'
import { BookingSaga } from './saga/booking.saga'
import { Booking } from '../database/entities/booking.entity'
import { EntityManager, Repository, DataSource} from 'typeorm'
import { InjectRepository } from '@nestjs/typeorm'

@Injectable()
export class BookingsService {
	private readonly logger = new Logger(BookingsService.name)

	constructor(
		@InjectRepository(Booking)
		private bookingRepository: Repository<Booking>,
		private dataSource: DataSource,
		private bookingSaga: BookingSaga
	) {}

	async reserveBooking(dto: ReserveBookingDto) {
		const { event_id, user_id } = dto

		this.logger.log(`Бронирование для пользователя ${user_id} на событие ${event_id}`)

		return await this.dataSource.transaction(
			async (tx: EntityManager) => {
				const booking = await this.bookingSaga.execute(event_id, user_id, tx)

				this.logger.log(`Бронь ${booking.id} создана успешно`)
				return booking
			}
		)
	}

	async getUserBookings(userId: string) {
		return this.bookingRepository.find({
			where: { userId },
			order: { createdAt: 'DESC' }
		})
	}

	async getBookingsCount(eventId: number): Promise<number> {
		return this.bookingRepository.count({
			where: { eventId }
		})
	}
}

