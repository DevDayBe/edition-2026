FROM node:22-bookworm-slim AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --registry=https://packagefeedproxy.microsoft.io/npm --no-audit --no-fund

COPY index.html tsconfig.json vite.config.ts ./
COPY src ./src
ARG VITE_API_URL
ARG VITE_ANOMALY_URL
RUN npm run build

FROM mcr.microsoft.com/dotnet/nightly/yarp:2.3-preview
WORKDIR /app
COPY --from=build /app/dist /app/wwwroot
ENV ASPNETCORE_URLS=http://+:5000
ENV YARP_ENABLE_STATIC_FILES=true
EXPOSE 5000
ENTRYPOINT ["dotnet", "/app/yarp.dll"]
