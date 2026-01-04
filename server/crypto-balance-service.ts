import { Connection, PublicKey, LAMPORTS_PER_SOL } from "@solana/web3.js";

interface CryptoBalance {
  currency: string;
  balance: number;
  usdValue: number;
}

interface PriceData {
  solana?: { usd: number };
  ethereum?: { usd: number };
}

const SOLANA_RPC_URL = process.env.SOLANA_RPC_URL || "https://api.mainnet-beta.solana.com";
const ETHERSCAN_API_KEY = process.env.ETHERSCAN_API_KEY || "";

let cachedPrices: PriceData = {};
let lastPriceFetch = 0;
const PRICE_CACHE_DURATION = 30000;

async function fetchCryptoPrices(): Promise<PriceData> {
  const now = Date.now();
  if (now - lastPriceFetch < PRICE_CACHE_DURATION && Object.keys(cachedPrices).length > 0) {
    return cachedPrices;
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    
    const response = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=solana,ethereum&vs_currencies=usd",
      { signal: controller.signal }
    );
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      console.error("Failed to fetch crypto prices:", response.status);
      throw new Error("Failed to fetch prices from CoinGecko");
    }

    cachedPrices = await response.json();
    lastPriceFetch = now;
    return cachedPrices;
  } catch (error) {
    console.error("Error fetching crypto prices:", error);
    if (Object.keys(cachedPrices).length > 0) {
      return cachedPrices;
    }
    throw new Error("Unable to fetch real-time prices");
  }
}

async function getSolanaBalance(address: string): Promise<number> {
  try {
    const connection = new Connection(SOLANA_RPC_URL, "confirmed");
    const publicKey = new PublicKey(address);
    const balance = await connection.getBalance(publicKey);
    return balance / LAMPORTS_PER_SOL;
  } catch (error) {
    console.error("Error fetching Solana balance:", error);
    return 0;
  }
}

async function getEthereumBalance(address: string): Promise<number> {
  try {
    let url = `https://api.etherscan.io/api?module=account&action=balance&address=${address}&tag=latest`;
    if (ETHERSCAN_API_KEY) {
      url += `&apikey=${ETHERSCAN_API_KEY}`;
    }
    
    const response = await fetch(url);
    
    if (!response.ok) {
      return 0;
    }

    const data = await response.json();
    if (data.status === "1" && data.result) {
      return parseFloat(data.result) / 1e18;
    }
    return 0;
  } catch (error) {
    console.error("Error fetching Ethereum balance:", error);
    return 0;
  }
}

export async function getWalletBalance(currency: string, address: string): Promise<CryptoBalance> {
  const prices = await fetchCryptoPrices();
  
  let balance = 0;
  let usdPrice = 0;

  if (currency === "SOL") {
    balance = await getSolanaBalance(address);
    usdPrice = prices.solana?.usd || 0;
  } else if (currency === "ETH") {
    balance = await getEthereumBalance(address);
    usdPrice = prices.ethereum?.usd || 0;
  }

  return {
    currency,
    balance,
    usdValue: balance * usdPrice,
  };
}

export async function getTotalUsdBalance(wallets: { currency: string; address: string }[]): Promise<{
  total: number;
  balances: CryptoBalance[];
}> {
  const balancePromises = wallets.map(w => getWalletBalance(w.currency, w.address));
  const balances = await Promise.all(balancePromises);
  
  const total = balances.reduce((sum, b) => sum + b.usdValue, 0);
  
  return { total, balances };
}

export async function getCryptoPrices(): Promise<{ sol: number; eth: number }> {
  const prices = await fetchCryptoPrices();
  return {
    sol: prices.solana?.usd || 0,
    eth: prices.ethereum?.usd || 0,
  };
}
