FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY server.js .

USER node

EXPOSE 3100

CMD ["npm", "start"]
