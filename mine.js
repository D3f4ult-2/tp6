// 1. Couper le minage automatique
await provider.send("evm_setAutomine", [false]);
// 2. Envoyer deux transactions : elles attendent
await alice.sendTransaction({ to: bobAddr, value: 1n });
await alice.sendTransaction({ to: bobAddr, value: 1n });
// 3. Miner un bloc à la demande
await provider.send("evm_mine", []);
const b = await provider.send("eth_getBlockByNumber", ["latest", false]);
console.log(b.transactions.length); 