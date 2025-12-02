import { NestFactory } from '@nestjs/core'
import { ConfigService } from '@nestjs/config'
import { AppModule } from './app.module'
import { MicroserviceOptions, Transport } from '@nestjs/microservices'
import { ValidationPipe } from '@nestjs/common'

async function bootstrap() {
	const app = await NestFactory.create(AppModule)

	app.useGlobalPipes(
		new ValidationPipe({
			transform: true,
			whitelist: true,
			forbidNonWhitelisted: true
		})
	)
	const configService = app.get(ConfigService)

	app.connectMicroservice<MicroserviceOptions>({
		transport: Transport.RMQ,
		options: {
			urls: [configService.get('RABBITMQ_URL') || 'amqp://localhost:5672'],
			queue: 'bookings_queue',
			queueOptions: {
				durable: true
			},
			noAck: false,
			socketOptions: {
				heartbeatIntervalInSeconds: 60,
				reconnectTimeInSeconds: 5
			}
		}
	})

	await app.startAllMicroservices()

	const PORT = configService.get('PORT')
	app.enableCors()
	await app.listen(PORT ?? 3002)
}
bootstrap()
