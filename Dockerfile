FROM node:24-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

# ── Install all dependencies ───────────────────────────────────────────────────
FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# ── Build ──────────────────────────────────────────────────────────────────────
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# NEXT_PUBLIC_* vars are baked into the client bundle at build time —
# they must be passed as build args, not runtime env vars.
ARG NEXT_PUBLIC_STRAPI_URL
ENV NEXT_PUBLIC_STRAPI_URL=$NEXT_PUBLIC_STRAPI_URL
ARG NEXT_PUBLIC_SITE_URL=https://eaglecommonwealth.com
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL

ENV NEXT_DIST_DIR=.next
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm build

# ── Production runner ──────────────────────────────────────────────────────────
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV NEXT_DIST_DIR=.next
ENV PORT=6200

RUN addgroup --system --gid 1001 nodejs \
 && adduser  --system --uid 1001 nextjs

COPY --from=builder /app/public             ./public
COPY --from=builder /app/next.config.ts     ./next.config.ts
COPY --from=builder /app/tsconfig.json      ./tsconfig.json
COPY --from=builder /app/package.json       ./package.json
COPY --from=builder /app/pnpm-workspace.yaml ./pnpm-workspace.yaml
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=deps    /app/node_modules       ./node_modules

USER nextjs

EXPOSE 6200
CMD ["node_modules/.bin/next", "start", "-p", "6200"]
