import { waitForDebugger } from "inspector";
import { wallet } from "./dev-wallet.json";
import { Transaction,SystemProgram,Connection,Keypair,LAMPORTS_PER_SOL,sendAndConfirmTransaction,PublicKey } from "@solana/web3.js";
const from=Keypair.fromSecretKey(new Uint8Array(wallet));
const to=new PublicKey("");
const connection= new Connection("https://api.devnet.solana.com");
(async()=>{
    try {
        //add this instruction to the transaction
        const balance=await connection.getBalance(from.publicKey);
        const transaction=new Transaction().add(
            SystemProgram.transfer({
                fromPubkey:from.publicKey,
                toPubkey:to,
                lamports:LAMPORTS_PER_SOL/100,
            })
        );
        transaction.recentBlockhash=(
            await connection.getLatestBlockhash('confirmed')    
        ).blockhash;
        transaction.feePayer=from.publicKey;
        const fee =(await connection.getFeeForMessage(transaction.compileMessage(),'confirmed')).value || 0;
        transaction.instructions.pop();
        transaction.add(
        SystemProgram.transfer({
        fromPubkey: from.publicKey,
         toPubkey: to,
          lamports: balance - fee,
})
);
        //This actually sends the transaction to the blockchain: connection → Sends to Devnet transaction → The transfer we built.[from] → Your wallet signs it (because only the sender can authorize spending).Returns a transaction signature (like a receipt ID).
        const signature=await sendAndConfirmTransaction(connection,transaction,[from]);
        console.log(`Success! Check out your TX here:
https://explorer.solana.com/tx/${signature}?cluster=devnet`);
    } catch (error) {
        console.log("error",error);
    }
})();