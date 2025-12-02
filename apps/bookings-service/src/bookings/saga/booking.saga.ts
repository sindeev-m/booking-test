import { Injectable, Logger, NotFoundException, ConflictException } from '@nestjs/common'
import { EntityManager } from 'typeorm'
import { Booking } from '../../database/entities/booking.entity'
import { EventsClientService } from '../../events-client/events-client.service'

@Injectable()
export class BookingSaga {
	private readonly logger = new Logger(BookingSaga.name)

	constructor(private eventsClient: EventsClientService) {}

	async execute(
		eventId: number,
		userId: string,
		tx: EntityManager
	) {
		try {

			this.logger.debug(`Шаг 1: Проверяем существование события ${eventId}`)
			const event = await this.eventsClient.getEvent(eventId)
 			if (!event) {
				throw new NotFoundException(`Событие с ID ${eventId} не найдено`)
			}



			this.logger.debug(`Шаг 2: Проверяем дубликат с блокировкой`)
			const existing = await tx
				.createQueryBuilder(Booking, 'booking')
				.where('booking.eventId = :eventId', { eventId })
				.andWhere('booking.userId = :userId', { userId })
				.setLock('pessimistic_write')
				.getOne()

			if (existing) {
				throw new ConflictException('Пользователь уже забронировал это событие')
			}



			this.logger.debug(`Шаг 3: Блокируем бронирования для события ${eventId}`)
			const currentBookings = await tx
				.createQueryBuilder(Booking, 'booking')
				.where('booking.eventId = :eventId', { eventId })
				.select('booking.id')
				.setLock('pessimistic_write')
				.getMany()

			const currentBookingsCount = currentBookings.length
 
			if (currentBookingsCount >= event.totalSeats) {
				throw new ConflictException('Мест нет')
			}



			this.logger.debug(`Шаг 4: Создаем бронь для пользователя ${userId}`)

			const booking = tx.create(Booking, {
				eventId,
				userId,
				createdAt: new Date()
			})



			const savedBooking = await tx.save(Booking, booking)

			this.logger.log(`Saga завершена успешно для брони ${savedBooking.id}`)

			return savedBooking
      
		} catch (error) {
			this.logger.error(`Saga завершилась с ошибкой: ${error.message}`)
			throw error
		}
	}
}