# Usa a imagem oficial do Node.js versão LTS leve (alpine = menor tamanho)
FROM node:20-alpine

# Define o diretório de trabalho dentro do container
WORKDIR /app

# Copia os arquivos de dependências primeiro (otimiza cache do Docker)
# Se package.json ou yarn.lock não mudar, o Docker usa o cache da camada
COPY package.json yarn.lock ./

# Instala apenas as dependências de produção com Yarn
RUN yarn install --production --frozen-lockfile

# Copia o restante do código da aplicação
COPY . .

# Porta que a API vai escutar dentro do container
EXPOSE 3000

# Comando para iniciar a aplicação
CMD ["node", "src/server.js"]
