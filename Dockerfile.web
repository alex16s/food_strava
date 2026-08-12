FROM node:24-alpine AS deps
WORKDIR /usr/src/app

COPY package.json package-lock.json ./
COPY apps/web/package.json apps/web/package.json
COPY packages/shared/package.json packages/shared/package.json
COPY tsconfig.base.json ./

RUN npm install

COPY . .

RUN npm --workspace packages/shared run build
RUN npm --workspace apps/web run build

FROM node:24-alpine AS runner
WORKDIR /usr/src/app

COPY --from=deps /usr/src/app/node_modules ./node_modules
COPY --from=deps /usr/src/app/package.json ./package.json
COPY --from=deps /usr/src/app/apps/web/.next ./apps/web/.next
COPY --from=deps /usr/src/app/apps/web/package.json ./apps/web/package.json
COPY --from=deps /usr/src/app/apps/web/public ./apps/web/public
COPY --from=deps /usr/src/app/apps/web/next.config.mjs ./apps/web/next.config.mjs
COPY --from=deps /usr/src/app/apps/web/app ./apps/web/app
COPY --from=deps /usr/src/app/packages/shared/dist ./packages/shared/dist

EXPOSE 3000

ENV NODE_ENV=production
ENV PORT=3000
CMD ["npm", "--workspace", "apps/web", "run", "start"]
