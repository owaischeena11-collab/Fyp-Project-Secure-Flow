
# Use Node.js 22 Alpine as the base image
FROM node:22-alpine

# Set working directory inside container
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies only
RUN npm ci --omit=dev

# Copy application source code
COPY src/ ./src/

# Create non-root user for security
USER node

# Application port
EXPOSE 3000

# Start the API
CMD ["node", "src/server.js"]
