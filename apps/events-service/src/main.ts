import { NestFactory } from '@nestjs/core'
import { MicroserviceOptions, Transport } from '@nestjs/microservices'
import { AppModule } from './app.module'
import { ConfigService } from '@nestjs/config'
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
	const port = configService.get('PORT')

	app.connectMicroservice<MicroserviceOptions>({
		transport: Transport.RMQ,
		options: {
			urls: [process.env.RABBITMQ_URL || 'amqp://admin:admin@localhost:5672'],
			queue: 'events_queue',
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
	await app.listen(port || 3003)
}
bootstrap()

