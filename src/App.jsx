import { useState, useEffect, useCallback } from 'react';
import {
  isConnected,
  getAddress,
  requestAccess,
  signTransaction,
} from '@stellar/freighter-api';
import { getXLMBalance, fundWithFriendbot, sendXLM } from './stellar';
import './App.css';

export default function App() {
  const [walletConnected, setWalletConnected] = useState(false);
  const [publicKey, setPublicKey] = useState('');
  const [balance, setBalance] = useState(null);
  const [destination, setDestination] = useState('');
  const [amount, setAmount] = useState('');
  const [txStatus, setTxStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fundingLoading, setFundingLoading] = useState(false);
  const [balanceLoading, setBalanceLoading] = useState(false);

  const fetchBalance = useCallback(async (pk) => {
    setBalanceLoading(true);
    try {
      const bal = await getXLMBalance(pk);
      setBalance(bal);
    } catch {
      setBalance('Error');
    } finally {
      setBalanceLoading(false);
    }
  }, []);

  // Auto-reconnect if Freighter already authorized
  useEffect(() => {
    (async () => {
      try {
        const { isConnected: connected } = await isConnected();
        if (connected) {
          const { address, error } = await getAddress();
          if (!error && address) {
            setPublicKey(address);
            setWalletConnected(true);
            fetchBalance(address);
          }
        }
      } catch {
        // Freighter not installed or not authorized yet
      }
    })();
  }, [fetchBalance]);

  async function connectWallet() {
    setLoading(true);
    setTxStatus(null);
    try {
      const { isConnected: connected } = await isConnected();
      if (!connected) {
        setTxStatus({
          type: 'error',
          message: 'Freighter wallet not found. Please install the Freighter browser extension.',
        });
        return;
      }
      // requestAccess triggers the Freighter popup
      const { address, error } = await requestAccess();
      if (error) throw new Error(error.message || 'Access denied');
      if (!address) throw new Error('Could not retrieve public key');
      setPublicKey(address);
      setWalletConnected(true);
      fetchBalance(address);
    } catch (err) {
      setTxStatus({ type: 'error', message: err.message || 'Failed to connect wallet' });
    } finally {
      setLoading(false);
    }
  }

  function disconnectWallet() {
    setWalletConnected(false);
    setPublicKey('');
    setBalance(null);
    setTxStatus(null);
    setDestination('');
    setAmount('');
  }

  async function handleFund() {
    setFundingLoading(true);
    setTxStatus(null);
    try {
      await fundWithFriendbot(publicKey);
      setTxStatus({ type: 'success', message: '🎉 Account funded with 10,000 XLM from Friendbot!' });
      fetchBalance(publicKey);
    } catch (err) {
      setTxStatus({ type: 'error', message: err.message || 'Funding failed' });
    } finally {
      setFundingLoading(false);
    }
  }

  async function handleSend(e) {
    e.preventDefault();
    setLoading(true);
    setTxStatus(null);
    try {
      const result = await sendXLM(publicKey, destination, amount, signTransaction);
      setTxStatus({
        type: 'success',
        message: `✅ Transaction successful!`,
        hash: result.hash,
      });
      setDestination('');
      setAmount('');
      fetchBalance(publicKey);
    } catch (err) {
      setTxStatus({ type: 'error', message: err.message || 'Transaction failed' });
    } finally {
      setLoading(false);
    }
  }

  const shortKey = publicKey ? `${publicKey.slice(0, 6)}...${publicKey.slice(-6)}` : '';

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <span className="logo-icon">✦</span>
          <span>Stellar Pay</span>
        </div>
        <span className="network-badge">Testnet</span>
      </header>

      <main className="main">
        {!walletConnected ? (
          <div className="card connect-card">
            <h1>Simple Payment dApp</h1>
            <p className="subtitle">Connect your Freighter wallet to send XLM on Stellar Testnet</p>
            <button className="btn btn-primary" onClick={connectWallet} disabled={loading}>
              {loading ? 'Connecting...' : '🔗 Connect Freighter Wallet'}
            </button>
            <p className="hint">
              Don't have Freighter?{' '}
              <a href="https://www.freighter.app/" target="_blank" rel="noreferrer">
                Install it here
              </a>
            </p>
          </div>
        ) : (
          <>
            {/* Wallet Info */}
            <div className="card wallet-card">
              <div className="wallet-header">
                <div>
                  <div className="wallet-label">Connected Wallet</div>
                  <div className="wallet-address" title={publicKey}>{shortKey}</div>
                </div>
                <button className="btn btn-outline" onClick={disconnectWallet}>Disconnect</button>
              </div>

              <div className="balance-section">
                <div className="balance-label">XLM Balance</div>
                {balanceLoading ? (
                  <div className="balance-value loading">Loading...</div>
                ) : balance === null ? (
                  <div className="balance-unfunded">
                    <span>Account not funded</span>
                    <button className="btn btn-secondary" onClick={handleFund} disabled={fundingLoading}>
                      {fundingLoading ? 'Funding...' : '💧 Fund with Friendbot'}
                    </button>
                  </div>
                ) : (
                  <div className="balance-row">
                    <div className="balance-value">{balance} <span className="xlm-label">XLM</span></div>
                    <button className="btn btn-ghost" onClick={() => fetchBalance(publicKey)} disabled={balanceLoading}>↻</button>
                  </div>
                )}
              </div>
            </div>

            {/* Send XLM */}
            <div className="card send-card">
              <h2>Send XLM</h2>
              <form onSubmit={handleSend}>
                <div className="field">
                  <label>Destination Address</label>
                  <input
                    type="text"
                    placeholder="G..."
                    value={destination}
                    onChange={e => setDestination(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label>Amount (XLM)</label>
                  <input
                    type="number"
                    placeholder="0.0"
                    min="0.0000001"
                    step="any"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    required
                  />
                </div>
                <button
                  className="btn btn-primary full-width"
                  type="submit"
                  disabled={loading || balance === null}
                >
                  {loading ? 'Sending...' : '🚀 Send XLM'}
                </button>
              </form>
            </div>

            {/* Friendbot (if already funded) */}
            {balance !== null && (
              <div className="card fund-card">
                <span>Need more testnet XLM?</span>
                <button className="btn btn-secondary" onClick={handleFund} disabled={fundingLoading}>
                  {fundingLoading ? 'Funding...' : '💧 Friendbot Faucet'}
                </button>
              </div>
            )}
          </>
        )}

        {/* Transaction Status */}
        {txStatus && (
          <div className={`status-card ${txStatus.type}`}>
            <p>{txStatus.message}</p>
            {txStatus.hash && (
              <a
                href={`https://stellar.expert/explorer/testnet/tx/${txStatus.hash}`}
                target="_blank"
                rel="noreferrer"
                className="tx-link"
              >
                View on Stellar Expert →
              </a>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
