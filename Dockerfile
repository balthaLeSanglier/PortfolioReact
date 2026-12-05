FROM node:20-alpine AS build

WORKDIR /app

# Source maps are not needed to serve the production bundle and use extra build memory.
ENV GENERATE_SOURCEMAP=false

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:1.27-alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
