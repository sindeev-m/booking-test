import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm'

@Entity('events')
export class Event {
	@PrimaryGeneratedColumn('increment')
	id: number

	@Column({ name: 'name', type: 'varchar' })
	name: string

	@Column({ name: 'total_seats', type: 'integer' })
	totalSeats: number
}