# ─── LUXE Store Demo ─────────────────────────────────────────────────────────
# Lightweight Docker image using Node.js Alpine

FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy dependency manifests first (better layer caching)
COPY package*.json ./

# Install production dependencies only
RUN npm ci --omit=dev

# Copy application source
COPY . .

# Expose the application port
EXPOSE 3000

# Run as non-root user for security
USER node

# Start the server
CMD ["node", "server.js"]
