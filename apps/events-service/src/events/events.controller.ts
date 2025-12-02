import { Controller,  HttpStatus} from '@nestjs/common'
import { MessagePattern, Payload, Ctx, RmqContext } from '@nestjs/microservices'
import { EventsService } from './events.service'
import { EventsResponse } from './events-response.interface'

@Controller('events')
export class EventsController {
	constructor(private readonly eventsService: EventsService) {}


	@MessagePattern({ cmd: 'get_event' })
	async handleGetEvent(@Payload() data: { id: number }, @Ctx() context: RmqContext) {
		const channel = context.getChannelRef()
		const originalMsg = context.getMessage()

		try {
			const event = await this.eventsService.findOne(data.id)
 			if (channel && !channel.closed) {
				channel.ack(originalMsg)
			}
			
			return <EventsResponse>{
				data:event,
				error: null,
				code: HttpStatus.OK
			}

		} catch (error) {
			if(channel && !channel.closed) {
				channel.nack(originalMsg, false, false)
			}
			
			return <EventsResponse>{
				data: null,
				error: error.message,
				code: error.status
			}
		}
	}

	@MessagePattern({ cmd: 'check_availability' })
	async handleCheckAvailability(@Payload() data: { id: number }, @Ctx() context: RmqContext) {
		const channel = context.getChannelRef()
		const originalMsg = context.getMessage()

		try {
			const availability = await this.eventsService.getAvailability(data.id)

			if (channel && !channel.closed) {
				channel.ack(originalMsg)
			}
			return <EventsResponse>{
				data:availability,
				error: null,
				code: 200
			}

		} catch (error) {
			if (channel && !channel.closed) {
				channel.nack(originalMsg, false, false)
			}
			 
			return <EventsResponse>{
				data: null,
				error: error.message,
				code: error.status
			}
		}
	}
}

