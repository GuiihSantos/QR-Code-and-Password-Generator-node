import chalk from "chalk";

const mainPrompt = [
  {
    name: "Select",
    description: chalk.blue.bold(
      "Escolha a ferramenta (1 - QRCODE ou 2 - PASSWORD)"
    ),
    pattern: /^[1-2]+$/, // Padrão
    message: chalk.red("Escolha apenas entre 1 ou 2"), // Mensagem de erro2
    require: true,
  },
];

export default mainPrompt;
