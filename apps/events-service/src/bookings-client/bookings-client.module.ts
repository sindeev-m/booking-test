import { Module } from '@nestjs/common'
import { ClientsModule, Transport } from '@nestjs/microservices'
import { BookingsClientService } from './bookings-client.service'
import { ConfigModule, ConfigService } from '@nestjs/config'

@Module({
	imports: [
		ClientsModule.registerAsync([
			{
				name: 'BOOKINGS_SERVICE',
				imports: [ConfigModule],
				useFactory: (configService: ConfigService) => ({
					transport: Transport.RMQ,
					options: {
						urls: [configService.get<string>('RABBITMQ_URL', 'amqp://localhost:5672')],
						queue: 'bookings_queue',
						queueOptions: {
							durable: true
						},
						socketOptions: {
							heartbeatIntervalInSeconds: 60,
							reconnectTimeInSeconds: 5
						}
					}
				}),
				inject: [ConfigService]
			}
		])
	],
	providers: [BookingsClientService],
	exports: [BookingsClientService]
})
export class BookingsClientModule {}

