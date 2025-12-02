FROM node:20-alpine AS base

WORKDIR /app

COPY package*.json ./
COPY nest-cli.json ./
COPY tsconfig*.json ./

RUN npm ci

COPY apps ./apps

RUN npm run build

COPY apps/bookings-service/ormconfig.ts ./dist/apps/bookings-service/
COPY apps/events-service/ormconfig.ts ./dist/apps/events-service/

FROM node:20-alpine AS production

WORKDIR /app

COPY package*.json ./

RUN npm ci --only=production

COPY --from=base /app/dist ./dist
COPY --from=base /app/node_modules ./node_modules
COPY --from=base /app/apps ./apps

EXPOSE 3000 3002 3003

CMD ["node", "/app/dist/api-gateway/src/main.js"]