FROM node:22-alpine

WORKDIR /app

COPY backend/package*.json ./backend/
RUN cd backend && npm ci --omit=dev

COPY backend ./backend
COPY public ./public

ENV NODE_ENV=production \
    PORT=3000

EXPOSE 3000
USER node

WORKDIR /app/backend
CMD ["node", "server.js"]
