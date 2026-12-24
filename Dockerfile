FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build
# The sample deck is for development only, so its photos stay out of the image.
RUN rm -rf dist/server/sample-photos
RUN npm prune --omit=dev

FROM node:22-alpine
# Take the Alpine security fixes published since the base image was built
# (busybox, libcrypto3 and so on).
RUN apk upgrade --no-cache
ENV NODE_ENV=production
ENV PORT=3000
WORKDIR /app
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
# Somewhere the app may write, for a volume at DATA_DIR=/data.
RUN mkdir /data && chown node:node /data
# The server starts with plain node, so the package managers that come with
# the base image are not needed here. Their own bundled dependencies are most
# of what an image scan reports.
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
    /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack \
    /opt/yarn-* /usr/local/bin/yarn /usr/local/bin/yarnpkg
USER node
EXPOSE 3000
CMD ["node", "dist/server/index.js"]
