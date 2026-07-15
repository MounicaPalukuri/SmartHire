# Use Node.js LTS version
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy dependency manifests
COPY package*.json ./

# Install dependencies (including Prisma CLI)
RUN npm ci

# Copy Prisma schema
COPY prisma ./prisma/

# Generate Prisma Client
RUN npx prisma generate

# Copy the rest of the application code
COPY . .

# Create directory for uploads and ensure correct permissions
RUN mkdir -p uploads

# Expose backend port
EXPOSE 5000

# Execute migrations, seed (optional/conditional), and start the server
CMD ["sh", "-c", "npx prisma migrate deploy && node prisma/seed.js && npm start"]
