import * as StellarSdk from '@stellar/stellar-sdk';

const HORIZON_URL = 'https://horizon-testnet.stellar.org';
const NETWORK_PASSPHRASE = StellarSdk.Networks.TESTNET;

export const server = new StellarSdk.Horizon.Server(HORIZON_URL);

/**
 * Fetch XLM balance for a given public key
 */
export async function getXLMBalance(publicKey) {
  try {
    const account = await server.loadAccount(publicKey);
    const xlm = account.balances.find(b => b.asset_type === 'native');
    return xlm ? parseFloat(xlm.balance).toFixed(7) : '0.0000000';
  } catch (err) {
    if (err?.response?.status === 404) return null; // account not funded yet
    throw err;
  }
}

/**
 * Fund a testnet account via Friendbot
 */
export async function fundWithFriendbot(publicKey) {
  const res = await fetch(`https://friendbot.stellar.org?addr=${publicKey}`);
  if (!res.ok) throw new Error('Friendbot funding failed');
  return res.json();
}

/**
 * Send XLM from connected Freighter wallet to destination
 */
export async function sendXLM(senderPublicKey, destination, amount, signTransaction) {
  // Validate destination
  try {
    StellarSdk.Keypair.fromPublicKey(destination);
  } catch {
    throw new Error('Invalid destination address');
  }

  const amountNum = parseFloat(amount);
  if (isNaN(amountNum) || amountNum <= 0) throw new Error('Invalid amount');

  // Check if destination account exists; if not, auto-fund via Friendbot (testnet only)
  try {
    await server.loadAccount(destination);
  } catch (err) {
    if (err?.response?.status === 404) {
      try {
        await fundWithFriendbot(destination);
      } catch {
        throw new Error('Destination account does not exist on testnet and could not be auto-funded. Please fund it first at friendbot.stellar.org');
      }
    }
  }

  const sourceAccount = await server.loadAccount(senderPublicKey);

  const transaction = new StellarSdk.TransactionBuilder(sourceAccount, {
    fee: StellarSdk.BASE_FEE,
    networkPassphrase: NETWORK_PASSPHRASE,
  })
    .addOperation(
      StellarSdk.Operation.payment({
        destination,
        asset: StellarSdk.Asset.native(),
        amount: amountNum.toFixed(7),
      })
    )
    .setTimeout(30)
    .build();

  const xdr = transaction.toXDR();

  // Sign via Freighter (v6 API returns { signedTxXdr, error })
  const { signedTxXdr, error } = await signTransaction(xdr, {
    networkPassphrase: NETWORK_PASSPHRASE,
  });

  if (error) throw new Error(error.message || 'Transaction signing failed');

  const signedTx = StellarSdk.TransactionBuilder.fromXDR(signedTxXdr, NETWORK_PASSPHRASE);
  const result = await server.submitTransaction(signedTx);
  return result;
}
