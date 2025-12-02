import { Injectable, Inject, Logger, OnModuleInit, OnModuleDestroy, HttpException } from '@nestjs/common'
import { ClientProxy } from '@nestjs/microservices'
import { firstValueFrom, timeout, catchError, throwError, map } from 'rxjs'

@Injectable()
export class BookingsClientService implements OnModuleInit, OnModuleDestroy{
	private readonly logger = new Logger(BookingsClientService.name)

	constructor(
		@Inject('BOOKINGS_SERVICE') private client: ClientProxy
	) {}

	async onModuleInit() {
		try {
			await this.client.connect()
			this.logger.log('Подключено к Bookings Service через RabbitMQ')
		} catch (error) {
			this.logger.error('Не удалось подключиться к Bookings Service', error)
		}
	}

	async getBookingsCount(eventId: number): Promise<number> {
		try {
			const result = await this.sendRequest({ cmd: 'get_bookings_count' }, { eventId })
			return result.count || 0
		} catch (error: any) {
			this.logger.error(`Не удалось получить количество бронирований: ${error.message}`)
			throw error
		}
	}

	private async sendRequest(pattern: any, payload: any) {
		try {
			return await firstValueFrom(
				this.client.send(pattern, payload).pipe(
					timeout(10000),
					map((result) => {
						if (result.error) {
							throw new HttpException(result.error, result.code)
						}
						return result.data
					}),
					catchError((error) => {
						this.logger.error(`Ошибка вызова Bookings Service: ${error.message}`)
						return throwError(() => error)
					})
				)
			)
		} catch (error: any) {
			throw error
		}
	}

	async onModuleDestroy() {
		await this.client.close()
		this.logger.log('Отключено от Bookings Service через RabbitMQ')
	}
}

