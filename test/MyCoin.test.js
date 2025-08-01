const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MyCoin", function () {
  let myCoin;
  let owner;
  let addr1;
  let addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    
    const MyCoin = await ethers.getContractFactory("MyCoin");
    myCoin = await MyCoin.deploy();
  });

  describe("Deployment", function () {
    it("Should set the right owner", async function () {
      expect(await myCoin.owner()).to.equal(owner.address);
    });

    it("Should assign the total supply of tokens to the owner", async function () {
      const ownerBalance = await myCoin.balanceOf(owner.address);
      expect(await myCoin.totalSupply()).to.equal(ownerBalance);
    });

    it("Should have correct name and symbol", async function () {
      expect(await myCoin.name()).to.equal("My Coin");
      expect(await myCoin.symbol()).to.equal("MYC");
    });

    it("Should have 18 decimals", async function () {
      expect(await myCoin.decimals()).to.equal(18);
    });

    it("Should have initial supply of 1,000,000 tokens", async function () {
      const expectedSupply = ethers.parseEther("1000000");
      expect(await myCoin.totalSupply()).to.equal(expectedSupply);
    });
  });

  describe("Transfers", function () {
    it("Should transfer tokens between accounts", async function () {
      await myCoin.transfer(addr1.address, ethers.parseEther("50"));
      const addr1Balance = await myCoin.balanceOf(addr1.address);
      expect(addr1Balance).to.equal(ethers.parseEther("50"));

      await myCoin.connect(addr1).transfer(addr2.address, ethers.parseEther("25"));
      const addr2Balance = await myCoin.balanceOf(addr2.address);
      expect(addr2Balance).to.equal(ethers.parseEther("25"));
    });

    it("Should fail if sender doesn't have enough tokens", async function () {
      const initialOwnerBalance = await myCoin.balanceOf(owner.address);
      await expect(
        myCoin.connect(addr1).transfer(owner.address, 1)
      ).to.be.revertedWithCustomError(myCoin, "ERC20InsufficientBalance");

      expect(await myCoin.balanceOf(owner.address)).to.equal(
        initialOwnerBalance
      );
    });
  });

  describe("Minting", function () {
    it("Should allow owner to mint tokens", async function () {
      const initialSupply = await myCoin.totalSupply();
      const mintAmount = ethers.parseEther("1000");
      
      await myCoin.mint(addr1.address, mintAmount);
      
      expect(await myCoin.balanceOf(addr1.address)).to.equal(mintAmount);
      expect(await myCoin.totalSupply()).to.equal(initialSupply + mintAmount);
    });

    it("Should not allow non-owner to mint tokens", async function () {
      await expect(
        myCoin.connect(addr1).mint(addr2.address, ethers.parseEther("1000"))
      ).to.be.revertedWithCustomError(myCoin, "OwnableUnauthorizedAccount");
    });
  });

  describe("Burning", function () {
    it("Should allow token holders to burn their tokens", async function () {
      await myCoin.transfer(addr1.address, ethers.parseEther("100"));
      const initialBalance = await myCoin.balanceOf(addr1.address);
      const initialSupply = await myCoin.totalSupply();
      
      const burnAmount = ethers.parseEther("50");
      await myCoin.connect(addr1).burn(burnAmount);
      
      expect(await myCoin.balanceOf(addr1.address)).to.equal(
        initialBalance - burnAmount
      );
      expect(await myCoin.totalSupply()).to.equal(
        initialSupply - burnAmount
      );
    });

    it("Should not allow burning more tokens than balance", async function () {
      await expect(
        myCoin.connect(addr1).burn(ethers.parseEther("1"))
      ).to.be.revertedWithCustomError(myCoin, "ERC20InsufficientBalance");
    });
  });
});