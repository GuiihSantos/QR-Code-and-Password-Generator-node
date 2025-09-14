async function handle() {
  let caracters = [];
  let password = "";

  const passwordLength = process.env.PASSWORD_LENGHT;

  if (process.env.UPPERCASE_LETTERS === true) {
    caracters.push(..."ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  }

  if (process.env.LOWWERCASE_LETTERS) {
    caracters.push(..."abcdefghijklmnopqrstuvwxyz");
  }

  if (process.env.NUMBERS) {
    caracters.push(..."123456789");
  }

  if (process.env.SPECIAL_CARACTERS) {
    caracters.push(..."!@#$%¨&*");
  }

  for (let i = 0; i < passwordLength; i++) {
    const index = Math.floor(Math.random() * caracters.length);
    password += caracters[index];
  }
  return password;
}

export default handle;
