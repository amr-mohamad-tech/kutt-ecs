# Stage 1: Build Stage 
FROM node:22-alpine AS build

WORKDIR /kutt

RUN --mount=type=bind,source=package.json,target=package.json \
    --mount=type=bind,source=package-lock.json,target=package-lock.json \
    --mount=type=cache,target=/root/.npm \
    npm ci --omit=dev 

COPY . .

# Stage 2: Production Stage
FROM node:22-alpine AS production

RUN addgroup -g 1001 kuttgroup && adduser -u 1001 -G kuttgroup -D kuttuser

WORKDIR /kutt

COPY --chown=kuttuser:kuttgroup --from=build /kutt /kutt

EXPOSE 3000

USER kuttuser

CMD npm run migrate && npm start