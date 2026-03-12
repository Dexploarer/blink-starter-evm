import { http, createConfig } from "wagmi";
import { injected } from "wagmi/connectors";
import { bsc } from "wagmi/chains";

// Wagmi config for BNB Smart Chain (Mainnet)
export const config = createConfig({
  chains: [bsc],
  connectors: [
    injected(),
  ],
  transports: {
    [bsc.id]: http(),
  },
});
