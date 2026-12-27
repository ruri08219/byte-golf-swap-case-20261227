import fs from "node:fs";
const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name);
const output = data.map((byte) => {
  if (byte >= 65 && byte <= 90) return byte + 32;
  if (byte >= 97 && byte <= 122) return byte - 32;
  return byte;
});
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", output);
