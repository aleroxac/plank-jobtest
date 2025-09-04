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
FROM nginx:1.28.0-alpine3.21 AS main
RUN apk add --no-cache curl

ARG VITE_API_URL
ENV VITE_API_URL=${VITE_API_URL}
EXPOSE 80

COPY nginx/nginx.conf /etc/nginx/conf.d/default.conf
COPY dist /usr/share/nginx/html

HEALTHCHECK \
    --interval=30s \
    --timeout=3s \
    --retries=3 \
    CMD curl -sf http://localhost || exit 1
