# Simple, production-leaning Dockerfile
FROM node:18-alpine
WORKDIR /app

# Install only production deps
COPY app/package*.json ./app/
RUN cd app && npm ci --only=production

# Copy source
COPY app ./app

# Drop privileges
RUN addgroup -S nodejs && adduser -S nodeuser -G nodejs
USER nodeuser

EXPOSE 3000
CMD ["node", "app/app.js"]
