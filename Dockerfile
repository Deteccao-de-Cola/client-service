# Usa imagem oficial do Node.js
FROM node:22

WORKDIR src

COPY src/package.json .

COPY ./src .

RUN pwd
RUN ls -la

RUN npm install --legacy-peer-deps

EXPOSE 4200

CMD ["npm", "start", "--", "--host", "0.0.0.0", "--port", "4200"]