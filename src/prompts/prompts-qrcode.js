import chalk from "chalk";

const promptQrCode = [
  {
    name: "link",
    description: chalk.blueBright.bold("Digite o link para gerar o QRCode"),
  },
  {
    name: "type",
    description: chalk.yellow(
      "Escolha entre o tipo (1 - Normal) ou (2 - Terminal)"
    ),
    pattern: /^[1-2]+$/, // Padrão,
    message: chalk.red.italic("Escolha apenas entre 1 e 2"),
    require: true,
  },
];

export default promptQrCode;
