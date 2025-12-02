import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { EventsModule } from './events/events.module'
import path from 'path'

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: path.resolve(process.cwd(), 'apps/events-service/.env')
		}),
		EventsModule
	]
})
export class AppModule {}

