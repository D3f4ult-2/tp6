import { parseUnits, formatEther, formatUnits } from "ethers";

const gaz = 21000n; // un transfert simple
const prix = parseUnits("3", "gwei"); // prix d'une unité
const priorityFee = parseUnits("0.5", "gwei"); // frais de priorité
const frais = gaz * (prix+priorityFee); 

console.log("Frais en wei :", frais);
console.log("Frais en gwei:", formatUnits(frais, "gwei"));
console.log("Frais en ETH :", formatEther(frais));
// cles.js
import { ethers } from "ethers";
const w = ethers.Wallet.createRandom();
console.log("privée ", w.privateKey);
console.log("publique", w.signingKey.publicKey);
console.log("adresse ", w.address);
console.log("phrase ", w.mnemonic.phrase);