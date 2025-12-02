import 'reflect-metadata';
import { DataSource } from 'typeorm';
import path from 'path';

 export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_DATABASE || 'booking',
  entities: [path.join(__dirname, 'src', 'database', 'entities', '*.{ts,js}')],
  migrations: [path.join(__dirname, 'src', 'database', 'migrations', '*.{ts,js}')],
  migrationsTableName: 'bookings_migrations',
  synchronize: false,
  logging: true,
});