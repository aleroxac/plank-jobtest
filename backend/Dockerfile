FROM node:23.9.0-alpine3.21 AS base


## --- layer: deps
# FROM base AS deps
# WORKDIR /app
# COPY package*.json ./
# RUN npm install



## --- layer: build
# FROM base AS build
# WORKDIR /app
# COPY --from=deps /app/node_modules ./node_modules
# COPY . .
# RUN npm run build



## --- layer: main
FROM base AS main
RUN apk add --no-cache curl

ARG PORT
ENV PORT=${PORT}
EXPOSE 8000

WORKDIR /app
# COPY --from=deps /app/node_modules ./node_modules
COPY . . 

HEALTHCHECK \
    --interval=30s \
    --timeout=3s \
    --retries=3 \
    CMD curl -sf http://localhost:${PORT}/health || exit 1

USER node
CMD ["npm", "run", "start"]
