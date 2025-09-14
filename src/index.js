import prompt from "prompt";
import mainPrompt from "./prompts/promts-main.js";
import createPassword from "./services/password/create.js";
import createQrcode from "./services/qr-code/create.js";

async function main() {
  prompt.get(mainPrompt, async (err, result) => {
    if (result.Select == 1) await createQrcode();
    if (result.Select == 2) await createPassword();
  });

  prompt.start();
}

main();
