# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

COPY src/package*.json ./

RUN npm install --legacy-peer-deps

COPY src/ ./

RUN npm run build

# Produção
FROM nginx:alpine AS production

COPY nginx.conf /etc/nginx/nginx.conf

COPY --from=builder /app/dist /usr/share/nginx/html

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:80/ || exit 1

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

FROM node:22-alpine AS development

WORKDIR /app

COPY src/package*.json ./
RUN npm install --legacy-peer-deps

COPY src/ ./

EXPOSE 4200

CMD ["npm", "start", "--", "--host", "0.0.0.0", "--port", "4200"]
