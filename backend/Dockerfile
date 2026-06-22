FROM node:20-slim

WORKDIR /app

# Copy package info and install dependencies
COPY package.json ./
RUN npm install --only=production

# Copy application source
COPY . .

RUN mkdir -p /app/data

COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 8000

CMD ["/entrypoint.sh"]
