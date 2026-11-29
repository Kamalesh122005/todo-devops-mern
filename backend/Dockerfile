FROM node:18
WORKDIR /app
COPY package.json /app
COPY package-lock.json /app
RUN npm install
COPY . .
EXPOSE 5001
CMD ["npm", "start"]