import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  LogOut,
  MailCheck,
  PackageCheck,
  RefreshCw,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { api } from '../lib/api';
import { formatCurrency, ORDER_STATUS_LABELS, PAYMENT_STATUS_LABELS } from '../shared/rulesEngine';
import type { BuyerOverview } from '../shared/buyerTypes';

interface PurchasesViewProps {
  currency: string;
  onOpenTracking: (trackingToken: string) => void;
  onOpenShop: (slug: string) => void;
  onToast: (type: 'success' | 'error' | 'info', title: string, description?: string) => void;
}

const SESSION_KEY = 'simcova_buyer_session_v1';

interface BuyerSession {
  token: string;
  email: string;
}

function loadSession(): BuyerSession | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as BuyerSession) : null;
  } catch {
    return null;
  }
}

export const PurchasesView: React.FC<PurchasesViewProps> = ({
  currency,
  onOpenTracking,
  onOpenShop,
  onToast,
}) => {
  const [session, setSession] = useState<BuyerSession | null>(() => loadSession());
  const [overview, setOverview] = useState<BuyerOverview | null>(null);
  const [loading, setLoading] = useState(false);

  // ===== Connexion par code email =====
  const [email, setEmail] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [devCode, setDevCode] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);

  const loadOverview = useCallback(
    async (token: string) => {
      setLoading(true);
      try {
        setOverview(await api.buyerOverview(token));
      } catch (err) {
        // session expirée : retour à la connexion
        sessionStorage.removeItem(SESSION_KEY);
        setSession(null);
        setOverview(null);
        onToast('error', 'Session expirée', err instanceof Error ? err.message : undefined);
      } finally {
        setLoading(false);
      }
    },
    [onToast]
  );

  useEffect(() => {
    if (session?.token && !overview) loadOverview(session.token);
  }, [session, overview, loadOverview]);

  const handleRequestCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setBusy(true);
    try {
      const res = await api.requestBuyerCode(email.trim());
      setCodeSent(true);
      setDevCode(res.devCode ?? null);
      onToast('success', 'Code envoyé', `Consultez la boîte ${email.trim()} — valable 10 minutes.`);
    } catch (err) {
      onToast('error', 'Envoi impossible', err instanceof Error ? err.message : undefined);
    } finally {
      setBusy(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || code.trim().length !== 6) return;
    setBusy(true);
    try {
      const res = await api.verifyBuyerCode(email.trim(), code.trim());
      const newSession = { token: res.token, email: res.email };
      try {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(newSession));
      } catch {
        // stockage indisponible — session mémoire seulement
      }
      setSession(newSession);
      setDevCode(null);
      setCode('');
    } catch (err) {
      onToast('error', 'Code refusé', err instanceof Error ? err.message : undefined);
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setSession(null);
    setOverview(null);
    setCodeSent(false);
    setEmail('');
    setCode('');
  };

  // ==================== ÉCRAN CONNEXION ====================
  if (!session) {
    return (
      <div className="mx-auto max-w-md px-4 py-10 sm:px-6">
        <div className="rounded-[var(--sim-radius-xl)] border border-[var(--sim-border-hairline)] bg-[var(--sim-bg-surface)] p-6 shadow-[var(--sim-shadow-2)]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-[var(--sim-radius-md)] bg-[var(--sim-steel-950)]">
              <PackageCheck className="w-5 h-5 text-[var(--sim-accent-400)]" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-[var(--sim-text-primary)]">Mes achats</h1>
              <p className="text-xs text-[var(--sim-text-secondary)]">Sans compte — identifiez-vous par email</p>
            </div>
          </div>

          {!codeSent ? (
            <form onSubmit={handleRequestCode} className="mt-6 space-y-4">
              <p className="text-xs leading-relaxed text-[var(--sim-text-secondary)]">
                Saisissez l'adresse électronique utilisée lors de vos commandes : nous vous envoyons un code à 6
                chiffres pour consulter votre historique complet — commandes, vendeurs, liens de suivi.
              </p>
              <div>
                <label htmlFor="buyer-email" className="sim-label">
                  Adresse électronique
                </label>
                <input
                  id="buyer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vous@exemple.com"
                  autoComplete="email"
                  className="sim-input"
                />
              </div>
              <button type="submit" disabled={busy} className="sim-btn-primary w-full py-3 text-sm">
                <MailCheck className="w-4 h-4" />
                <span>{busy ? 'Envoi du code…' : 'Recevoir mon code d’accès'}</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyCode} className="mt-6 space-y-4">
              <p className="text-xs leading-relaxed text-[var(--sim-text-secondary)]">
                Un code à 6 chiffres a été envoyé à <strong className="text-[var(--sim-text-primary)]">{email}</strong>.
                Il est valable 10 minutes.
              </p>
              {devCode && (
                <div className="rounded-[var(--sim-radius-md)] bg-[var(--sim-warning-bg)] p-3 text-center text-xs text-[var(--sim-warning-text)]">
                  <p className="font-bold">Mode démo (email non configuré)</p>
                  <p className="mt-1 font-mono text-lg tracking-[0.35em] font-bold">{devCode}</p>
                </div>
              )}
              <div>
                <label htmlFor="buyer-code" className="sim-label">
                  Code d’accès (6 chiffres)
                </label>
                <input
                  id="buyer-code"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={6}
                  required
                  autoFocus
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="••••••"
                  className="sim-input text-center font-mono text-2xl tracking-[0.5em]"
                />
              </div>
              <button type="submit" disabled={busy || code.length !== 6} className="sim-btn-primary w-full py-3 text-sm">
                <ShieldCheck className="w-4 h-4" />
                <span>{busy ? 'Vérification…' : 'Accéder à mes achats'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCodeSent(false);
                  setDevCode(null);
                  setCode('');
                }}
                className="w-full text-center text-xs font-semibold text-[var(--sim-accent-600)] hover:underline"
              >
                Renvoyer le code / changer d'adresse
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // ==================== ÉCRAN HISTORIQUE ====================
  const st = overview?.stats;
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      {/* En-tête */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-[var(--sim-radius-md)] bg-[var(--sim-steel-950)]">
            <PackageCheck className="w-5 h-5 text-[var(--sim-accent-400)]" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-[var(--sim-text-primary)]">Mes achats</h1>
            <p className="text-xs text-[var(--sim-text-muted)]">{session.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => overview && loadOverview(session.token)}
            className="sim-btn-secondary py-2 px-3 text-xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Actualiser</span>
          </button>
          <button type="button" onClick={handleLogout} className="sim-btn-secondary py-2 px-3 text-xs">
            <LogOut className="w-3.5 h-3.5" />
            <span>Quitter</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      {st && (
        <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="sim-card p-4">
            <p className="text-[10px] font-bold uppercase text-[var(--sim-text-muted)]">Commandes</p>
            <p className="mt-1 font-mono-nums text-xl font-bold text-[var(--sim-text-primary)]">{st.totalOrders}</p>
          </div>
          <div className="sim-card p-4">
            <p className="text-[10px] font-bold uppercase text-[var(--sim-text-muted)]">Payées</p>
            <p className="mt-1 font-mono-nums text-xl font-bold text-[var(--sim-success-text)]">{st.paidCount}</p>
          </div>
          <div className="sim-card p-4">
            <p className="text-[10px] font-bold uppercase text-[var(--sim-text-muted)]">Total dépensé (TTC)</p>
            <p className="mt-1 font-mono-nums text-xl font-bold text-[var(--sim-text-primary)]">
              {formatCurrency(st.totalSpentTTC, currency)}
            </p>
          </div>
          <div className="sim-card p-4">
            <p className="text-[10px] font-bold uppercase text-[var(--sim-text-muted)]">Vendeurs fréquentés</p>
            <p className="mt-1 font-mono-nums text-xl font-bold text-[var(--sim-accent-600)]">{st.vendorsCount}</p>
          </div>
        </div>
      )}

      {/* Vendeurs fréquentés */}
      {overview && overview.vendors.length > 0 && (
        <section className="mt-6">
          <h2 className="font-display text-base font-bold text-[var(--sim-text-primary)]">
            Vos concessionnaires
          </h2>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {overview.vendors.map((v) => (
              <button
                key={v.shopSlug}
                type="button"
                onClick={() => onOpenShop(v.shopSlug)}
                className="sim-card p-4 text-left hover:border-[var(--sim-accent-500)] transition-colors group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--sim-radius-sm)] bg-[var(--sim-steel-950)] font-display text-sm font-extrabold uppercase text-[#F59E0B]">
                    {v.shopName.slice(0, 2)}
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[var(--sim-text-primary)] truncate group-hover:text-[var(--sim-accent-600)]">
                      {v.shopName}
                    </p>
                    <p className="text-[11px] text-[var(--sim-text-muted)]">{v.city || 'Livraison nationale'}</p>
                  </div>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[11px] text-[var(--sim-text-secondary)]">
                  <span className="font-mono-nums">
                    {v.ordersCount} commande{v.ordersCount > 1 ? 's' : ''}
                  </span>
                  <span className="font-mono-nums font-semibold">{formatCurrency(v.spentTTC, currency)}</span>
                </div>
                <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--sim-accent-600)]">
                  <Store className="w-3 h-3" />
                  Voir la boutique
                  <ArrowRight className="w-3 h-3" />
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Commandes */}
      <section className="mt-6">
        <h2 className="font-display text-base font-bold text-[var(--sim-text-primary)]">Historique des commandes</h2>
        {!overview || overview.orders.length === 0 ? (
          <div className="mt-3 sim-card py-12 px-6 text-center">
            <PackageCheck className="mx-auto w-10 h-10 text-[var(--sim-text-muted)]" />
            <p className="mt-3 font-display text-base font-bold text-[var(--sim-text-primary)]">
              Aucune commande à cette adresse
            </p>
            <p className="mt-1 text-sm text-[var(--sim-text-secondary)]">
              Passez votre première commande depuis le catalogue — elle apparaîtra ici automatiquement.
            </p>
          </div>
        ) : (
          <div className="mt-3 space-y-3">
            {overview.orders.map((o) => (
              <article key={o.id} className="sim-card p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-mono font-bold text-sm text-[var(--sim-text-primary)]">{o.orderNumber}</p>
                    <p className="text-[11px] text-[var(--sim-text-muted)]">
                      {new Date(o.createdAt).toLocaleString('fr-FR', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono-nums font-bold text-sm text-[var(--sim-text-primary)]">
                      {formatCurrency(o.grandTotal, currency)}
                    </p>
                    <span
                      className={`mt-0.5 inline-block rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                        o.paymentStatus === 'paid'
                          ? 'bg-[var(--sim-success-bg)] text-[var(--sim-success-text)]'
                          : o.paymentStatus === 'refunded'
                          ? 'bg-[var(--sim-error-bg)] text-[var(--sim-error-text)]'
                          : o.paymentStatus === 'expired'
                          ? 'bg-[var(--sim-bg-muted)] text-[var(--sim-text-muted)]'
                          : 'bg-[var(--sim-warning-bg)] text-[var(--sim-warning-text)]'
                      }`}
                    >
                      {PAYMENT_STATUS_LABELS[o.paymentStatus] || o.paymentStatus}
                    </span>
                  </div>
                </div>

                <div className="mt-2.5 space-y-1 text-xs text-[var(--sim-text-secondary)]">
                  {o.items.slice(0, 3).map((it, i) => (
                    <p key={i} className="truncate">
                      {it.quantity} × {it.productTitle}
                      {it.variantLabel ? ` — ${it.variantLabel}` : ''}
                    </p>
                  ))}
                  {o.items.length > 3 && <p className="text-[11px] text-[var(--sim-text-muted)]">+ {o.items.length - 3} autre(s) article(s)</p>}
                </div>

                {o.vendors.length > 0 && (
                  <p className="mt-2 text-[11px] text-[var(--sim-text-muted)]">
                    Vendu par : {o.vendors.map((v) => v.name).join(', ')}
                  </p>
                )}
                {o.balanceDue > 0 && o.paymentStatus === 'paid' && (
                  <p className="mt-1.5 text-[11px] font-semibold text-[var(--sim-warning-text)]">
                    Solde à la livraison : {formatCurrency(o.balanceDue, currency)}
                  </p>
                )}

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-[var(--sim-text-muted)]">
                    {ORDER_STATUS_LABELS[o.items[0]?.itemStatus] ? `Préparation : ${ORDER_STATUS_LABELS[o.items[0].itemStatus]}` : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenTracking(o.trackingToken)}
                    className="inline-flex items-center gap-1.5 rounded-[var(--sim-radius-md)] bg-[var(--sim-steel-950)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--sim-steel-800)] transition-colors"
                  >
                    <PackageCheck className="w-3.5 h-3.5" />
                    <span>Suivre / gérer</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
