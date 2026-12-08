// encrypt-site.js (run with: node encrypt-site.js)
const fs = require("fs");
const crypto = require("crypto");

const PASSPHRASE = "change-this-to-your-secret-passphrase";
const inputHtml = fs.readFileSync("./realsite/site.html");

const salt = crypto.randomBytes(16);
const iv = crypto.randomBytes(12);
const key = crypto.pbkdf2Sync(PASSPHRASE, salt, 100000, 32, "sha256");

const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([cipher.update(inputHtml), cipher.final()]);
const authTag = cipher.getAuthTag();

// Web Crypto AES-GCM expects ciphertext + authTag appended together
const payload = Buffer.concat([salt, iv, encrypted, authTag]);

fs.mkdirSync("./realsite", { recursive: true });
fs.writeFileSync("./realsite/site.enc", payload);
console.log("Wrote ./realsite/site.enc");
