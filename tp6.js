
import { ethers } from "ethers";

const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
const alice = await provider.getSigner(0);
const bob = ethers.Wallet.createRandom().connect(provider);
const tx = await alice.sendTransaction({
to: bob.address, value: ethers.parseEther("1.5") });
const recu = await tx.wait();
console.log("Bloc", recu.blockNumber, "Gaz", recu.gasUsed);
console.log(ethers.formatEther(await provider.getBalance(bob.address)));
console.log(await provider.getTransactionCount(alice.address));
/*
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
const alice = await provider.getSigner(0);
const bob = ethers.Wallet.createRandom().connect(provider);
const tx = await alice.sendTransaction({
to: '0xbda5747bfd65f08deb54cb465eb87d40e51b197e', value: ethers.parseEther("0.5") });
const recu = await tx.wait();
console.log("Bloc", recu.blockNumber, "Gaz", recu.gasUsed);
console.log(ethers.formatEther(await provider.getBalance(bob.address)));
console.log(await provider.getTransactionCount(alice.address));
*/