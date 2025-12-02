import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm'

@Entity('bookings')
export class Booking {

	@PrimaryGeneratedColumn('increment')
	id: number

	@Column({ name: 'event_id', type: 'integer' })
	eventId: number

	@Column({ name: 'user_id', type: 'varchar' })
	userId: string

	@Column({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
	createdAt: Date
}