import prompt from "prompt";
import promptQrCode from "../../prompts/prompts-qrcode.js";
import handle from "./handle.js";

async function createQrcode() {
  prompt.get(promptQrCode, handle);

  prompt.start();
}

export default createQrcode;
