# TrabalhoLuis

Aplicativo para conhecer plantas e consultar informações sobre espécies, desenvolvido com React Native e Expo.

## Tecnologias utilizadas

- React Native e Expo: interface do aplicativo.
- Node.js e Express: backend e rota de pesquisa.
- API pública do iNaturalist: informações sobre plantas.
- SQLite: armazenamento local das plantas favoritas.

## Requisitos

- Node.js e npm instalados no computador.
- Expo Go instalado no celular.
- Conexão com a internet para pesquisar na API.

## Como iniciar o backend

Abra um terminal na pasta principal do projeto e execute:

```bash
cd backend
npm install
node index.js
```

Deixe esse terminal aberto. O backend ficará ativo na porta 3000.

## Como conectar o aplicativo ao backend

No arquivo `servicos/pesquisar.js`, a variável `ENDERECO_BACKEND` deve conter um endereço pelo qual o celular consiga acessar o backend.

Para usar pela rede Wi-Fi:

1. Conecte o celular e o computador à mesma rede.
2. No Windows, execute `ipconfig` no terminal e encontre o endereço IPv4 da rede Wi-Fi.
3. Em `servicos/pesquisar.js`, coloque esse endereço na variável, mantendo a porta 3000. Por exemplo:

```js
const ENDERECO_BACKEND = 'http://192.168.2.8:3000';
```

O IP acima é apenas um exemplo e pode mudar conforme a rede.

Se a rede não permitir que o celular acesse o computador, será necessário disponibilizar o backend por outro meio, como um túnel próprio para a porta 3000. O túnel do Expo não expõe o backend automaticamente.

## Como iniciar o aplicativo

Abra outro terminal na pasta principal do projeto e execute:

```bash
npm install
npx expo start --tunnel
```

Leia o QR Code com o Expo Go no celular. Mantenha o terminal do backend aberto durante o uso.

## Funcionalidades

- Catálogo de plantas e informações sobre cuidados.
- Pesquisa de espécies pelo iNaturalist, por meio do backend.
- Visualização dos detalhes de uma planta.
- Lista de favoritas salva localmente no dispositivo com SQLite.