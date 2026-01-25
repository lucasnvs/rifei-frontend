FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=base /app/dist ./dist

ENV PORT=4173
EXPOSE 4173

CMD ["serve", "-s", "dist", "-l", "4173"]
