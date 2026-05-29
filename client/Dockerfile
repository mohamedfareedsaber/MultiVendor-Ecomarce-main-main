FROM node:lts-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN NODE_OPTIONS=--max-old-space-size=2048 npm install --legacy-peer-deps

COPY . .

RUN NODE_OPTIONS=--max-old-space-size=2048 npm run build

FROM node:lts-alpine

RUN npm install -g serve

WORKDIR /app

COPY --from=builder /app/build ./build

EXPOSE 3000

CMD ["serve", "-s", "build", "-l", "3000"]