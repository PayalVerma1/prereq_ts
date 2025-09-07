import { Keypair } from "@solana/web3.js";
import  bs58  from "bs58";

let kp = Keypair.generate(); 
console.log(`You have successfully generated a new keypair: ${kp.publicKey.toBase58()}`);
function wallettobase58(){
    let wallet=kp.secretKey;
    let base58=bs58.encode(wallet);
    return base58;
}
function base58towallet(){
    let base58=wallettobase58();
    let wallet=bs58.decode(base58);
    
    return wallet;
}
const a=wallettobase58();
const b=base58towallet();
console.log("wallettobase58",a,"base58towallet  ",b);
