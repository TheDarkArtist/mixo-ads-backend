# bun setup
FROM oven/bun:1.1.20 AS base
WORKDIR /app

# Copy package manifests
COPY bun.lockb package.json ./

# now nstall deps
RUN bun install --frozen-lockfile

# app thingy, setup work dir etc
FROM base AS app
WORKDIR /app
COPY . .

# setup envs
ENV NODE_ENV=production
ENV PORT=3000

# Expose port
EXPOSE 3000

# Run your Bun app (example: src/server.ts)
CMD ["bun", "run", "src/server.ts"]

