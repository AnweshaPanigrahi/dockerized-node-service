# Stage 1 - build dependencies
FROM node:18-alpine AS builder
WORKDIR /app

# Copy package files and install production deps
COPY package*.json ./
RUN npm ci --only=production

# Copy the rest of the application code
COPY . .

# Stage 2 - final runtime image
FROM node:18-alpine
WORKDIR /app

# Copy app from builder stage
COPY --from=builder /app . 

# Expose application port
EXPOSE 3000

# Command to run the app
CMD ["node", "index.js"]
