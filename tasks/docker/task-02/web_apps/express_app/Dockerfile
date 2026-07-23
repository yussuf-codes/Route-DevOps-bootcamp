FROM node:latest

WORKDIR /srv/web_app/

COPY package*.json .

RUN npm install

COPY . .

EXPOSE 6000

CMD ["npm", "start"]
