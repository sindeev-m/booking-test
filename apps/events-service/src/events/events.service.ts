import { Injectable, NotFoundException } from '@nestjs/common'
import { BookingsClientService } from '../bookings-client/bookings-client.service'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Event as EventEntity } from '../database/entities/event.entity'

@Injectable()
export class EventsService {
	constructor(
		@InjectRepository(EventEntity)
		private eventRepository: Repository<EventEntity>,
		private bookingsClient: BookingsClientService
	) {}


	async findOne(id: number) {
		const event = await this.eventRepository.findOne({
			where: { id }
		})

		if (!event) {
			throw new NotFoundException(`Событие с ID ${id} не найдено`)
		}
		
		return event
	}

	async getAvailability(id: number) {
		const event = await this.findOne(id)
		const bookedCount = await this.bookingsClient.getBookingsCount(id)
		return {
			available: event.totalSeats - bookedCount,
			total: event.totalSeats,
			booked: bookedCount
		}
	}
}

