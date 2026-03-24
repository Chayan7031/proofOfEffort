import { 
  Address, 
  rpc, 
  xdr, 
  Networks, 
  TransactionBuilder, 
  Contract,
  ScInt
} from '@stellar/stellar-sdk';
import { signTransaction } from '@stellar/freighter-api';

const RPC_URL = "https://soroban-testnet.stellar.org";
const NETWORK_PASSPHRASE = Networks.TESTNET;
const CONTRACT_ID = "CDHU3Z3ED7AL4AYTPCUCN6BBTPE77CSNK7TWYP5D7H5R6MG4GEFLAER3";

const server = new rpc.Server(RPC_URL);

/**
 * Creates a rush transaction.
 */
export async function createRush(
  userAddress: string,
  description: string,
  validator: string,
  amount: number,
  tokenAddress: string
) {
  console.log('Building transaction with:', { userAddress, description, validator, amount, tokenAddress });
  
  try {
    const account = await server.getAccount(userAddress);
    const contract = new Contract(CONTRACT_ID);

    // Use Address.fromString for better parsing reliability
    const userAddr = Address.fromString(userAddress);
    const validatorAddr = Address.fromString(validator);
    const tokenAddr = Address.fromString(tokenAddress);

    const tx = new TransactionBuilder(account, {
      fee: "1000",
      networkPassphrase: NETWORK_PASSPHRASE,
    })
      .addOperation(
        contract.call(
          "create_rush",
          userAddr.toScVal(),
          xdr.ScVal.scvString(description),
          validatorAddr.toScVal(),
          new ScInt(Math.floor(amount * 10000000)).toI128(), // Assuming XLM precision
          tokenAddr.toScVal(),
          xdr.ScVal.scvU64(new xdr.Uint64(100)) // Default duration_ledger
        )
      )
      .setTimeout(30)
      .build();

    const { signedTxXdr } = await signTransaction(tx.toXDR(), {
      networkPassphrase: NETWORK_PASSPHRASE,
    });

    if (!signedTxXdr) throw new Error("Transaction signing failed");

    const sendResponse = await server.sendTransaction(
      TransactionBuilder.fromXDR(signedTxXdr, NETWORK_PASSPHRASE)
    );

    return sendResponse;
  } catch (err: any) {
    console.error('Detailed Error in createChallenge:', err);
    throw err;
  }
}

/**
 * Submits proof for a challenge.
 */
export async function submitProof(userAddress: string, id: number, proof: string) {
  try {
    const account = await server.getAccount(userAddress);
    const contract = new Contract(CONTRACT_ID);

    const tx = new TransactionBuilder(account, {
      fee: "1000",
      networkPassphrase: NETWORK_PASSPHRASE,
    })
      .addOperation(
        contract.call(
          "submit_proof",
          xdr.ScVal.scvU32(id),
          xdr.ScVal.scvString(proof)
        )
      )
      .setTimeout(30)
      .build();

    const { signedTxXdr } = await signTransaction(tx.toXDR(), {
      networkPassphrase: NETWORK_PASSPHRASE,
    });

    if (!signedTxXdr) throw new Error("Transaction signing failed");

    const sendResponse = await server.sendTransaction(
      TransactionBuilder.fromXDR(signedTxXdr, NETWORK_PASSPHRASE)
    );

    return sendResponse;
  } catch (err: any) {
    console.error('Detailed Error in submitProof:', err);
    throw err;
  }
}

/**
 * Resolves (Approves/Rejects) a rush.
 */
export async function resolveRush(userAddress: string, id: number, approved: boolean) {
  try {
    const account = await server.getAccount(userAddress);
    const contract = new Contract(CONTRACT_ID);

    const tx = new TransactionBuilder(account, {
      fee: "1000",
      networkPassphrase: NETWORK_PASSPHRASE,
    })
      .addOperation(
        contract.call(
          "resolve_rush",
          xdr.ScVal.scvU32(id),
          xdr.ScVal.scvBool(approved)
        )
      )
      .setTimeout(30)
      .build();

    const { signedTxXdr } = await signTransaction(tx.toXDR(), {
      networkPassphrase: NETWORK_PASSPHRASE,
    });

    if (!signedTxXdr) throw new Error("Transaction signing failed");

    const sendResponse = await server.sendTransaction(
      TransactionBuilder.fromXDR(signedTxXdr, NETWORK_PASSPHRASE)
    );

    return sendResponse;
  } catch (err: any) {
    console.error('Detailed Error in resolveRush:', err);
    throw err;
  }
}
