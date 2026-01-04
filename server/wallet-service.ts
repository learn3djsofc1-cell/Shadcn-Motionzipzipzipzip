import { Keypair } from "@solana/web3.js";
import { ethers } from "ethers";
import crypto from "crypto";

const BASE58_ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

function encodeBase58(buffer: Uint8Array): string {
  const bytes = Array.from(buffer);
  const digits = [0];
  
  for (let i = 0; i < bytes.length; i++) {
    let carry = bytes[i];
    for (let j = 0; j < digits.length; j++) {
      carry += digits[j] << 8;
      digits[j] = carry % 58;
      carry = (carry / 58) | 0;
    }
    while (carry > 0) {
      digits.push(carry % 58);
      carry = (carry / 58) | 0;
    }
  }
  
  let result = '';
  for (let i = 0; i < bytes.length && bytes[i] === 0; i++) {
    result += BASE58_ALPHABET[0];
  }
  for (let i = digits.length - 1; i >= 0; i--) {
    result += BASE58_ALPHABET[digits[i]];
  }
  
  return result;
}

const ENCRYPTION_KEY = process.env.WALLET_ENCRYPTION_KEY;
const ALGORITHM = "aes-256-gcm";

function validateEncryptionKey(): string {
  if (!ENCRYPTION_KEY) {
    throw new Error("WALLET_ENCRYPTION_KEY environment variable is required for wallet encryption");
  }
  if (!/^[a-f0-9]{64}$/i.test(ENCRYPTION_KEY)) {
    throw new Error("WALLET_ENCRYPTION_KEY must be a 64-character hexadecimal string");
  }
  return ENCRYPTION_KEY;
}

interface WalletData {
  address: string;
  privateKey: string;
}

function encrypt(text: string): string {
  const validKey = validateEncryptionKey();
  const iv = crypto.randomBytes(16);
  const key = Buffer.from(validKey, "hex");
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
  
  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");
  
  const authTag = cipher.getAuthTag();
  
  return iv.toString("hex") + ":" + authTag.toString("hex") + ":" + encrypted;
}

function decrypt(encryptedData: string): string {
  const validKey = validateEncryptionKey();
  const parts = encryptedData.split(":");
  const iv = Buffer.from(parts[0], "hex");
  const authTag = Buffer.from(parts[1], "hex");
  const encryptedText = parts[2];
  
  const key = Buffer.from(validKey, "hex");
  const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
  decipher.setAuthTag(authTag);
  
  let decrypted = decipher.update(encryptedText, "hex", "utf8");
  decrypted += decipher.final("utf8");
  
  return decrypted;
}

export function generateSolanaWallet(): WalletData {
  const keypair = Keypair.generate();
  const address = keypair.publicKey.toBase58();
  const privateKey = encodeBase58(keypair.secretKey);
  
  return { address, privateKey };
}

export function generateEthereumWallet(): WalletData {
  const wallet = ethers.Wallet.createRandom();
  const address = wallet.address;
  const privateKey = wallet.privateKey;
  
  return { address, privateKey };
}

export function generateWallet(currency: "SOL" | "ETH"): WalletData {
  switch (currency) {
    case "SOL":
      return generateSolanaWallet();
    case "ETH":
      return generateEthereumWallet();
    default:
      throw new Error(`Unsupported currency: ${currency}`);
  }
}

export function encryptPrivateKey(privateKey: string): string {
  return encrypt(privateKey);
}

export function decryptPrivateKey(encryptedPrivateKey: string): string {
  return decrypt(encryptedPrivateKey);
}
