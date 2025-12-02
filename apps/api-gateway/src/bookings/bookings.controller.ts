import { HttpService } from '@nestjs/axios'
import { Body, Controller, HttpCode, HttpStatus, Logger, Post } from '@nestjs/common'
import { firstValueFrom } from 'rxjs'
import { ReserveBookingDto } from './dto/reserve-booking.dto'
import { ConfigService } from '@nestjs/config'
import { handleAxiosError } from '../errors/handle-axios.error'

@Controller('api/bookings')
export class BookingsController {
	private readonly logger = new Logger(BookingsController.name)
	constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService
  ) {}

	@Post('reserve')
	@HttpCode(HttpStatus.CREATED)
	async reserve(@Body() body: ReserveBookingDto) {
		this.logger.debug(`Запрос на бронирование для события ${body?.event_id} и пользователя ${body?.user_id}`)
		const bookingsServiceUrl = this.configService.get('BOOKINGS_SERVICE_URL') || 'http://localhost:3002'

		try {
			const response = await firstValueFrom(
				this.httpService.post(`${bookingsServiceUrl}/bookings/reserve`, body, {
					timeout: 10000
				})
			)
			return response.data
		} catch (error) {
			throw handleAxiosError(error)
		} 
	}
}
