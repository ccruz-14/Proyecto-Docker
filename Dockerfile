# Usamos la imagen oficial de Node.js
FROM node:18

# Creamos la carpeta de la app dentro del contenedor
WORKDIR /usr/src/app

# Copiamos los archivos de configuración de dependencias
COPY package*.json ./

# Instalamos las dependencias (Express)
RUN npm install

# Copiamos el resto del código de la aplicación
COPY . .

# Exponemos el puerto 3000
EXPOSE 3000

# Comando para arrancar la aplicación
CMD [ "node", "index.js" ]