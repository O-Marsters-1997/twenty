FROM node:24.19.0-alpine3.23@sha256:244cc2b53f46f9e876304391d17682b0ddae9ac33491f4857e25e35a36ba7995 AS front-deps

WORKDIR /app

RUN npm install --global bun@1.3.11

COPY ./package.json ./bun.lock ./bunfig.toml ./tsconfig.base.json /app/
COPY ./.moon /app/.moon
COPY ./patches /app/patches

COPY ./packages/twenty-e2e-testing/package.json ./packages/twenty-e2e-testing/moon.yml /app/packages/twenty-e2e-testing/
COPY ./packages/twenty-emails/package.json ./packages/twenty-emails/moon.yml /app/packages/twenty-emails/
COPY ./packages/twenty-front/package.json /app/packages/twenty-front/
COPY ./packages/twenty-oxlint-rules/package.json ./packages/twenty-oxlint-rules/moon.yml /app/packages/twenty-oxlint-rules/
COPY ./packages/twenty-shared/package.json /app/packages/twenty-shared/
COPY ./packages/twenty-ui/package.json /app/packages/twenty-ui/
COPY ./packages/twenty-utils/package.json ./packages/twenty-utils/moon.yml /app/packages/twenty-utils/

RUN bun install --frozen-lockfile --filter . --filter twenty-front --filter twenty-ui --filter twenty-shared && bun pm cache rm


FROM front-deps AS front-build

COPY ./packages/twenty-front /app/packages/twenty-front
COPY ./packages/twenty-ui /app/packages/twenty-ui
COPY ./packages/twenty-shared /app/packages/twenty-shared
COPY ./packages/twenty-oxlint-rules /app/packages/twenty-oxlint-rules
ENV MOON_TOOLCHAIN_FORCE_GLOBALS=true
RUN npx moon run twenty-front:lingui-extract twenty-front:lingui-compile
RUN npx moon run twenty-front:build


FROM golang:1.26-alpine3.23 AS go-build

WORKDIR /src

COPY ./packages/twenty-server-go/go.mod ./packages/twenty-server-go/go.sum ./
RUN go mod download

COPY ./packages/twenty-server-go ./
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/ ./cmd/api ./cmd/worker ./cmd/migrate


FROM alpine:3.23

RUN apk add --no-cache ca-certificates curl

WORKDIR /app

ARG APP_VERSION
ENV APP_VERSION=$APP_VERSION

COPY --from=go-build /out/api /out/worker /out/migrate /app/
COPY --chown=1000 --from=front-build /app/packages/twenty-front/build /app/front
COPY ./packages/twenty-docker/twenty/entrypoint.sh /app/entrypoint.sh
RUN chmod +x /app/entrypoint.sh && \
    mkdir -p /app/.local-storage && \
    chown 1000:1000 /app/.local-storage

LABEL org.opencontainers.image.source=https://github.com/twentyhq/twenty
LABEL org.opencontainers.image.description="Twenty image with the Go backend and frontend."

USER 1000

ENTRYPOINT ["/app/entrypoint.sh"]
CMD ["/app/api"]
