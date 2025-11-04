import { type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

export interface TokenData {
  address: string;
  name: string;
  symbol: string;
  priceUsd: string;
  marketCap: string;
  volume24h: string;
  liquidity?: string;
  priceChange24h: number;
  high24h?: string;
  low24h?: string;
  fdv?: string;
  totalSupply?: string;
  holders?: string;
  createdAt?: string;
  creator?: string;
  website?: string;
  twitter?: string;
  telegram?: string;
  discord?: string;
}

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  searchTokens(query: string): Promise<TokenData[]>;
  getTokenData(address: string): Promise<TokenData | null>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;

  constructor() {
    this.users = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async searchTokens(query: string): Promise<TokenData[]> {
    try {
      const searchTerm = query.toLowerCase();
      
      const response = await fetch(
        `https://api.dexscreener.com/latest/dex/search?q=${encodeURIComponent(query)}`
      );

      if (!response.ok) {
        throw new Error(`DexScreener API error: ${response.statusText}`);
      }

      const data = await response.json();
      
      if (!data.pairs || data.pairs.length === 0) {
        return [];
      }

      const solanaPairs = data.pairs.filter((pair: any) => {
        if (pair.chainId !== 'solana') return false;
        
        const tokenName = pair.baseToken?.name?.toLowerCase() || '';
        const tokenSymbol = pair.baseToken?.symbol?.toLowerCase() || '';
        
        return tokenName.includes(searchTerm) || tokenSymbol.includes(searchTerm);
      });

      const tokenMap = new Map<string, any>();
      
      for (const pair of solanaPairs) {
        const address = pair.baseToken?.address;
        if (!address) continue;

        if (!tokenMap.has(address)) {
          tokenMap.set(address, {
            address,
            name: pair.baseToken?.name || 'Unknown',
            symbol: pair.baseToken?.symbol || '???',
            priceUsd: this.formatPrice(parseFloat(pair.priceUsd || '0')),
            marketCap: this.formatNumber(pair.fdv || 0),
            volume24h: this.formatNumber(pair.volume?.h24 || 0),
            liquidity: this.formatNumber(pair.liquidity?.usd || 0),
            priceChange24h: parseFloat(pair.priceChange?.h24 || '0'),
            website: pair.info?.websites?.[0],
            twitter: pair.info?.socials?.find((s: any) => s.type === 'twitter')?.url,
            telegram: pair.info?.socials?.find((s: any) => s.type === 'telegram')?.url,
            discord: pair.info?.socials?.find((s: any) => s.type === 'discord')?.url,
          });
        }
      }

      return Array.from(tokenMap.values()).slice(0, 20);
    } catch (error) {
      console.error('Error in searchTokens:', error);
      throw error;
    }
  }

  async getTokenData(address: string): Promise<TokenData | null> {
    try {
      const response = await fetch(
        `https://api.dexscreener.com/latest/dex/tokens/${address}`
      );

      if (!response.ok) {
        return null;
      }

      const data = await response.json();
      
      if (!data.pairs || data.pairs.length === 0) {
        return null;
      }

      const solanaPair = data.pairs.find((pair: any) => pair.chainId === 'solana');
      if (!solanaPair) {
        return null;
      }

      return {
        address,
        name: solanaPair.baseToken?.name || 'Unknown',
        symbol: solanaPair.baseToken?.symbol || '???',
        priceUsd: this.formatPrice(parseFloat(solanaPair.priceUsd || '0')),
        marketCap: this.formatNumber(solanaPair.fdv || 0),
        volume24h: this.formatNumber(solanaPair.volume?.h24 || 0),
        liquidity: this.formatNumber(solanaPair.liquidity?.usd || 0),
        priceChange24h: parseFloat(solanaPair.priceChange?.h24 || '0'),
        fdv: this.formatNumber(solanaPair.fdv || 0),
        website: solanaPair.info?.websites?.[0],
        twitter: solanaPair.info?.socials?.find((s: any) => s.type === 'twitter')?.url,
        telegram: solanaPair.info?.socials?.find((s: any) => s.type === 'telegram')?.url,
        discord: solanaPair.info?.socials?.find((s: any) => s.type === 'discord')?.url,
      };
    } catch (error) {
      console.error('Error in getTokenData:', error);
      throw error;
    }
  }

  private formatPrice(value: number): string {
    if (value === 0) return '$0.00';
    if (value < 0.000001) {
      return `$${value.toExponential(2)}`;
    } else if (value < 0.01) {
      return `$${value.toFixed(6)}`;
    } else if (value < 1) {
      return `$${value.toFixed(4)}`;
    } else {
      return `$${value.toFixed(2)}`;
    }
  }

  private formatNumber(value: number): string {
    if (value >= 1e9) {
      return `$${(value / 1e9).toFixed(2)}B`;
    } else if (value >= 1e6) {
      return `$${(value / 1e6).toFixed(2)}M`;
    } else if (value >= 1e3) {
      return `$${(value / 1e3).toFixed(2)}K`;
    } else {
      return `$${value.toFixed(2)}`;
    }
  }
}

export const storage = new MemStorage();
