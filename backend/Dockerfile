FROM node:22-slim
WORKDIR /app

# Outils nécessaires pour compiler better-sqlite3
RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 make g++ \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
RUN npm ci --omit=dev
COPY src ./src

ENV PORT=5000
EXPOSE 5000
CMD ["npm", "start"]