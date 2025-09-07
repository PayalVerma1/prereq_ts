import { Keypair } from "@solana/web3.js";
let kp = Keypair.generate(); 
console.log(`You have successfully generated a new keypair: ${kp.publicKey.toBase58()}`)
console.log(`[${kp.secretKey.toString()}]`);
