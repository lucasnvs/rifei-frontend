# Etapa 1: Build do frontend
FROM node:20-alpine AS builder
WORKDIR /app

# Copia package.json e package-lock.json
COPY package*.json ./
RUN npm install

# Copia todo o código
COPY . .

# Declarando ARGs para pegar variáveis de ambiente do Railway
ARG VITE_FIREBASE_API_KEY
ARG VITE_FIREBASE_AUTH_DOMAIN
ARG VITE_FIREBASE_PROJECT_ID
ARG VITE_FIREBASE_STORAGE_BUCKET
ARG VITE_FIREBASE_MESSAGING_SENDER_ID
ARG VITE_FIREBASE_APP_ID

# Define as envs para o build do Vite
ENV VITE_FIREBASE_API_KEY=$VITE_FIREBASE_API_KEY
ENV VITE_FIREBASE_AUTH_DOMAIN=$VITE_FIREBASE_AUTH_DOMAIN
ENV VITE_FIREBASE_PROJECT_ID=$VITE_FIREBASE_PROJECT_ID
ENV VITE_FIREBASE_STORAGE_BUCKET=$VITE_FIREBASE_STORAGE_BUCKET
ENV VITE_FIREBASE_MESSAGING_SENDER_ID=$VITE_FIREBASE_MESSAGING_SENDER_ID
ENV VITE_FIREBASE_APP_ID=$VITE_FIREBASE_APP_ID

# Build do Vite
RUN npm run build

# Etapa 2: Servir o build
FROM node:20-alpine
WORKDIR /app
RUN npm install -g serve

# Copia apenas o build final
COPY --from=builder /app/dist ./dist

ENV PORT=4173
EXPOSE 4173

CMD ["serve", "-s", "dist", "-l", "4173"]
