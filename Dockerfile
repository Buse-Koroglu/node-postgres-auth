FROM node:19-alpine

WORKDIR /register-login-app

COPY package*.json .

RUN npm install

COPY . .

ENV PORT=5000
EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD  curl -f http://localhost:5000/health || exit 1

CMD ["node","server.js"]
