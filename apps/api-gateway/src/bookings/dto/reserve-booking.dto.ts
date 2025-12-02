import { Type } from 'class-transformer'
import { IsInt, IsString, IsNotEmpty, Min } from 'class-validator'

export class ReserveBookingDto {
	@Type(() => Number)
	@IsInt({message: 'Поле event_id должно быть числом'})
	@Min(1, {message: 'Поле event_id должно быть больше 0'})
	@IsNotEmpty({message: 'Поле event_id является обязательным'})
	event_id: number

	@IsString({message: 'Поле user_id должно быть строкой'})
	@IsNotEmpty({message: 'Поле user_id является обязательным'})
	user_id: string
}

