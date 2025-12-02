import { Injectable, Inject, Logger, OnModuleInit, OnModuleDestroy, HttpException } from '@nestjs/common'
import { ClientProxy } from '@nestjs/microservices'
import { firstValueFrom, timeout, catchError, throwError, map } from 'rxjs'

@Injectable()
export class EventsClientService implements OnModuleInit, OnModuleDestroy{
	private readonly logger = new Logger(EventsClientService.name)

	constructor(
		@Inject('EVENTS_SERVICE') private client: ClientProxy
	) {}

	async onModuleInit() {
		try {
			await this.client.connect()
			this.logger.log('Подключено к Events Service через RabbitMQ')
		} catch (error) {
			this.logger.error('Не удалось подключиться к Events Service', error)
		}
	}

	async getEvent(id: number) {
		return this.sendRequest({ cmd: 'get_event' }, { id })
	}

	async checkAvailability(id: number) {
		return this.sendRequest({ cmd: 'check_availability' }, { id })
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
						this.logger.error(`Ошибка вызова Events Service: ${error.message}`)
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
		this.logger.log('Отключено от Events Service через RabbitMQ')
	}
}

