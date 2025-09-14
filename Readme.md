# QR Code and Password Generator

Este é um kit de utilidades em Node.js projetado para oferecer funcionalidades de geração de QR Codes e criação de senhas. Ele foi construído para servir como uma ferramenta prática para e-commerces ou qualquer aplicação que necessite dessas funcionalidades básicas.

## Funcionalidades

- **Geração de QR Code:** Permite gerar QR Codes a partir de uma URL ou texto fornecido pelo usuário.
- **Criação de Senha:** Oferece uma maneira de gerar senhas aleatórias (a implementação exata depende do arquivo `create.js` e `handle.js` na pasta `password`).

## Dependências Principais

- `prompt`: Para interagir com o usuário via linha de comando.
- `qrcode`: (Provavelmente para a geração de QR Code, a ser confirmado no `package.json` ou `src/services/qr-code/index.js`).
- Outras dependências para geração de senha, se houverem.

## Uso

O `index.js` atua como o orquestrador principal, chamando as funções apropriadas baseadas na escolha do usuário:

- **Para gerar um QR Code:** Selecione a opção correspondente e siga as instruções para fornecer a URL/texto.
- **Para criar uma senha:** Selecione a opção de senha.

<img width="50%" height="594" alt="Image" src="https://github.com/user-attachments/assets/7cae3546-1d33-44fa-af0f-b388737f8451" />
<img width="50%" height="78" alt="Image" src="https://github.com/user-attachments/assets/76c18984-03f3-409a-af2c-b036fffd97d4" />
