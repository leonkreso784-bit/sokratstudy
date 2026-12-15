# Build from the repo root: docker build -f services/pdf-reader/Dockerfile .
FROM node:24-slim
WORKDIR /app
RUN corepack enable
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./
COPY packages/core packages/core
COPY packages/connectors packages/connectors
COPY services/pdf-reader services/pdf-reader
RUN pnpm install --frozen-lockfile --filter @sokrat/pdf-reader... --prod=false
ENV NODE_ENV=production
EXPOSE 8080
CMD ["pnpm", "--filter", "@sokrat/pdf-reader", "start"]
