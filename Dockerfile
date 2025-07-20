# Step 1: Install dependencies
FROM node:22.4.0-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install

# Step 2: Build
FROM node:22.4.0-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build && ls -la . && ls -la .next

# Step 3: Final image
FROM node:22.4.0-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3011
CMD ["npm", "start"]
