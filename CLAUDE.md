# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Hardhat-based ERC-20 token project called "My Coin (MYC)" that includes:
- Smart contract (`contracts/MyCoin.sol`) extending OpenZeppelin's ERC20 and Ownable
- Web3 frontend (`public/`) for token interaction via MetaMask
- Comprehensive test suite using Chai/Mocha
- Local development environment with Hardhat

## Development Commands

### Core Development Workflow
```bash
# Install dependencies
npm install

# Compile smart contracts
npm run compile

# Run all tests
npm run test

# Run specific test file
npx hardhat test test/MyCoin.test.js

# Start local blockchain (keep running in separate terminal)
npm run node

# Deploy contracts to local network
npm run deploy

# Start frontend server
npm run serve
```

### Development Network Setup
- Local Hardhat network runs on `http://127.0.0.1:8545`
- Chain ID: `1337` (consistent across hardhat.config.js and frontend)
- 10 test accounts with 10,000 ETH each
- MetaMask setup required for frontend interaction

## Architecture

### Smart Contract Architecture
- **MyCoin.sol**: ERC-20 token with minting (owner-only) and burning capabilities
- **Inheritance**: `ERC20` + `Ownable` from OpenZeppelin v5.4.0
- **Initial Supply**: 1,000,000 MYC tokens minted to deployer
- **Key Functions**: `mint()` (onlyOwner), `burn()` (public)

### Frontend Architecture
- **Vanilla JavaScript** with ethers.js v5.7.2 for Web3 integration
- **Contract Interaction**: Direct ABI-based contract calls
- **State Management**: Global variables for provider/signer/contract instances
- **Network Handling**: Automatic Hardhat local network switching
- **Input Validation**: Address format and amount validation functions

### Project Structure
```
contracts/MyCoin.sol      # Main ERC-20 contract
test/MyCoin.test.js       # Contract tests (deployment, transfers, minting, burning)
scripts/deploy.js         # Deployment script with logging
public/app.js            # Frontend Web3 logic with MetaMask integration
public/index.html        # UI with token interaction forms
hardhat.config.js        # Hardhat configuration (Solidity 0.8.27)
```

## Important Development Notes

### Contract Deployment
- After running `npm run deploy`, update `CONTRACT_ADDRESS` in `public/app.js`
- Default deployment address: `0x5FbDB2315678afecb367f032d93F642f64180aa3`
- Contract owner receives all initial tokens

### Frontend Integration
- MetaMask must be connected to Hardhat Local network (Chain ID: 1337)
- Test account #0: `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`
- Frontend automatically handles network switching and account detection

### Testing Strategy
- **beforeEach**: Fresh contract deployment for each test
- **Test Categories**: Deployment, Transfers, Minting, Burning
- **Error Testing**: Uses custom error matching for ERC20/Ownable errors
- **Balance Verification**: Checks both individual and total supply changes

### Security Considerations
- Owner-only minting with `onlyOwner` modifier
- Input validation for Ethereum addresses and positive amounts
- Error handling for insufficient balances and unauthorized access
- MetaMask connection state management

## Known Configuration Details

- **Solidity Version**: 0.8.27
- **OpenZeppelin Version**: 5.4.0
- **Ethers.js Version**: 5.7.2 (loaded via CDN)
- **Test Framework**: Hardhat Toolbox (includes Chai, Mocha, ethers)
- **Frontend Server**: http-server on port 3000