# 👻 GasGhost

> Mint onchain badges without ever touching ETH.

GasGhost is a gasless ERC-721 badge minter built on Base Sepolia, 
powered by the Universal Gas Framework (UGF). Users connect their 
wallet and mint verifiable achievement badges paying only TYI Mock USD — 
zero ETH required at any point.

Built for Mumbai Hackathon 2026 · Tychi Labs / UGF · Track: Minting

---

## 🚀 Live Demo

🔗 https://velvety-blancmange-371035.netlify.app/

---

## ✨ What It Does

- **Zero ETH minting** — gas is sponsored by UGF, user pays TYI Mock USD only
- **ERC-721 badges** — verifiable on-chain achievement certificates
- **8 badge types** — Winner, Participant, Speaker, Mentor, Volunteer, 
  Judge, Organiser, Custom
- **Live badge preview** — real-time animated card as you type
- **UGF flow indicator** — 5-step visual tracker (Auth → Quote → Settle 
  → Execute → Confirm)
- **On-chain proof** — every mint verified on BaseScan + UGF Scan
- **Shareable receipt** — tx hash, BaseScan link, UGF Scan link on success

---

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + TailwindCSS + Vite |
| Web3 | ethers.js v6.7.0 |
| Gasless SDK | @tychilabs/ugf-testnet-js |
| Wallet | MetaMask (EIP-1193) |
| Smart Contract | ERC-721 (OpenZeppelin) — Base Sepolia |
| Gas Sponsorship | UGF Gateway (universalgasframework.com) |
| Network | Base Sepolia · Chain ID 84532 |
| Settlement Token | TYI Mock USD (ERC-3009) |

---

## ⚙️ How It Works

GasGhost uses UGF's Remote Transaction model — no paymasters, 
no ERC-4337, no bundlers.
