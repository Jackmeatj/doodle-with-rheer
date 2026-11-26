FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm install --omit=dev
COPY server ./server
COPY --from=build /app/dist ./dist
RUN mkdir -p /app/data /app/uploads
ENV DATA_DIR=/app/data
ENV UPLOAD_DIR=/app/uploads
EXPOSE 3000
CMD ["node","server/index.js"]
