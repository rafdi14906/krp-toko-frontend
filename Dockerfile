FROM node:18-alpine

WORKDIR /app

# Copy package files first
COPY package*.json ./
RUN npm install

# Copy application
COPY . .

EXPOSE 3000
CMD ["npm", "run", "dev"]