FROM node:24-alpine AS deps
WORKDIR /usr/src/app

COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/package.json
COPY packages/shared/package.json packages/shared/package.json
COPY tsconfig.base.json ./

RUN npm install

COPY . .

RUN npm --workspace packages/shared run build
RUN npm --workspace apps/api run prisma:generate
RUN npm --workspace apps/api run build

FROM node:24-alpine AS runner
WORKDIR /usr/src/app

COPY --from=deps /usr/src/app/node_modules ./node_modules
COPY --from=deps /usr/src/app/package.json ./package.json
COPY --from=deps /usr/src/app/apps/api/dist ./apps/api/dist
COPY --from=deps /usr/src/app/apps/api/prisma ./apps/api/prisma
COPY --from=deps /usr/src/app/apps/api/.env.example ./apps/api/.env.example
COPY --from=deps /usr/src/app/packages/shared/dist ./packages/shared/dist

EXPOSE 4000

ENV NODE_ENV=production
CMD ["node", "apps/api/dist/index.js"]
