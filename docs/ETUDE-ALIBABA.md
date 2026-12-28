# Étude comparative SIMCOVA ↔ Alibaba.com — Fonctionnalités & système de prix

> Objectif : identifier précisément les mécanismes qui font le succès d'Alibaba.com, comparer
> avec l'état actuel de SIMCOVA, et spécifier ce qu'on peut intégrer — avec un focus particulier
> sur **la manière dont Alibaba construit et affiche ses prix**.
> Légende : ✅ déjà en place · 🔶 partiel / à enrichir · ➕ absent à construire

---

## 1. Le modèle Alibaba en une phrase

Alibaba.com est une **place de marché B2B de grossistes**, où le prix affiché n'est pas un prix
fixe mais le **point de départ d'une négociation** : le prix unitaire **baisse par paliers** selon
la quantité commandée (tier pricing), un **MOQ** (quantité minimum de commande) protège la
rentabilité du vendeur, l'acheteur peut **négocier** via le chat ou un **RFQ** (appel d'offres
inversé envoyé à plusieurs vendeurs à la fois), et la confiance est structurée par des
**badges de vérification** et le programme **Trade Assurance**.

---

## 2. LE SYSTÈME DE PRIX D'ALIBABA — anatomie détaillée

### 2.1 Prix par paliers de quantité (tier pricing) 🔥 le mécanisme central
Chaque fiche produit affiche un **tableau de paliers** :

| Quantité | Prix unitaire |
|---|---|
| 1 – 2 pièces | 12,50 $ |
| 3 – 99 pièces | 11,80 $ |
| 100 – 499 pièces | 10,90 $ |
| ≥ 500 pièces | 9,75 $ |

- Le prix **baisse automatiquement** quand la quantité franchit un palier — recalculé en direct
  dans le panier.
- Effet documenté : les paliers augmentent le panier moyen de **18 à 25 %** (études B2B citées
  par Seller Alibaba).
- Le meilleur prix est toujours réservé au palier le plus haut → incitation psychologique à
  « compléter » le palier supérieur.

### 2.2 MOQ — Minimum Order Quantity
- Quantité **minimum** que le vendeur accepte d'écouler en une commande (ex. MOQ 50 pièces).
- Protège la marge du vendeur (fabrication/logistique par lot).
- **Négociable** : l'acheteur peut demander un MOQ réduit, souvent en échange d'un prix unitaire
  légèrement plus haut ou d'une commande d'échantillon préalable.
- Alimente la segmentation : MOQ 50–500 pour le petit matériel, 1 000+ pour le très volumique.

### 2.3 Prix d'échantillon (sample order)
- Ordre court : l'acheteur achète **1 échantillon à prix unitaire élevé** (souvent + frais) pour
  valider la qualité **avant** la grosse commande.
- C'est la première marche de l'escalier : échantillon → petit lot → gros lot → prix plancher.

### 2.4 RFQ — Request for Quotation (appel d'offres inversé) 🔥 le cœur B2B
- L'acheteur **publie un besoin** (spécifications, quantité, délai, budget) **sans choisir de
  vendeur**.
- Plusieurs fournisseurs répondent avec des devis — généralement **sous 24 h**.
- L'acheteur compare les offres côte à côte et accepte celle qu'il veut → convertie en commande.
- Inversion fondamentale : ce n'est plus l'acheteur qui cherche, ce sont **les vendeurs qui
  se battent pour le client**.

### 2.5 Négociation 1-à-1
- Chat intégré avec chaque vendeur pour **personnaliser la commande et négocier le prix**.
- Pratique courante conseillée par Alibaba : contrer **10–15 % sous le prix affiché**, jouer la
  concurrence entre devis multiples.
- Sur SIMCOVA, l'équivalent structurel existe déjà : le mode **devis sur mesure** (quote) avec
  chiffrage vendeur et fil de discussion sécurisé.

### 2.6 Prix « catalogue » vs prix « sur devis »
- **Ready to Ship** : produits en stock, prix affiché ferme, expédition rapide.
- **Customized / OEM / ODM** : prix « Contact for price » — le produit est configuré
  (personnalisation logo, packaging, specs) et le prix sort d'un devis.
- Les fiches distinguent clairement ces deux régimes.

### 2.7 Autres leviers de prix Alibaba
- **Codes promo plateforme** et promotions vendeurs saisonnières (Super September, etc.).
- **Paiement échelonné** : typiquement 30 % à la commande / 70 % avant expédition, ou Lettre de
  Crédit pour les gros montants.
- **Incoterms** affichés (EXW / FOB / CIF) : le prix dépend du niveau de transport inclus.
- **Comparaison de produits** côte à côte (jusqu'à 5) sur prix unitaires par palier.

---

## 3. Les autres piliers fonctionnels d'Alibaba

### 3.1 Confiance & vérification des vendeurs
| Mécanisme Alibaba | Détail |
|---|---|
| **Gold Supplier** | Abonnement payant + vérification légale de l'entreprise par un tiers |
| **Verified Supplier** | **Audit physique d'usine** par un organisme indépendant (SGS, TÜV) — signal plus fort |
| **Trade Assurance** | Protection gratuite : remboursement si date d'expédition ou qualité non conformes ; médiation Alibaba ; réclamation sous 30 jours après réception |
| Notes & avis | Notes produit/vendeur avec historique de transactions |
| Stats vendeur publiques | Taux de réponse, délai de réponse, ancienneté, volume de transactions |

### 3.2 Découverte & conversion
- Recherche à facettes très dense + comparaison de produits.
- **Listes de souhaits**, historique de navigation, recommandations.
- **Suivi des fournisseurs** (follow) + alertes nouveautés.
- Messagerie asynchrone (chat) archivée, traduction intégrée.

### 3.3 Logistique & after-sales
- Devis de fret intégrés, Incoterms, suivi d'expédition.
- Litiges et médiation, programme de réclamations documenté (photos, rapports d'inspection).

---

## 4. Comparatif SIMCOVA ↔ Alibaba (état actuel)

### 4.1 Prix — le cœur du sujet
| Fonction | Alibaba | SIMCOVA aujourd'hui | Action |
|---|---|---|---|
| Prix unitaire simple | ✅ | ✅ `products.price` + variantes `priceOverride` | — |
| **Prix par paliers de quantité** | ✅ cœur du modèle | ➕ absent | **Construire (P0)** |
| **MOQ** | ✅ | ➕ absent (seule limite : quantité 1–99 panier) | **Construire (P0)** |
| Prix recalculé en direct selon la qty | ✅ | 🔶 panier calcule prix fixe × qty | Avec les paliers |
| **Prix d'échantillon** | ✅ | ➕ absent | Adapter au contexte (P2) |
| **RFQ multi-vendeurs** | ✅ | 🔶 devis sur mesure mais **mono-vendeur** (sur 1 produit précis) | **Construire (P1)** |
| **Négociation / contre-offre prix** | ✅ chat | 🔶 messagerie asynchrone + quote-offer vendeur existant | Enrichir (P1) |
| Prix catalogue vs sur devis | ✅ Ready to Ship vs OEM | ✅ « Commander tel quel » vs « Sur mesure/Devis » | Renommer/affiner |
| Codes promo plateforme | ✅ | ✅ Codes promo complets + appliqués en caisse | — |
| **Paiement échelonné** | ✅ 30/70, L/C | ✅ Acompte 10–90 % + solde livraison + virement | Déjà couvert |
| Incoterms / transport inclus | ✅ EXW/FOB/CIF | 🔶 Zones de livraison à forfait (Abidjan/Intérieur/CÉDÉAO) | Ajouter « enlèvement sur site » |
| Comparateur produits | ✅ | ➕ absent | P2 |

### 4.2 Confiance vendeurs
| Fonction | Alibaba | SIMCOVA | Action |
|---|---|---|---|
| Vérification entreprise | ✅ Gold Supplier (payée) | ✅ **KYC chiffré AES-256 + validation/certification admin** — plus exigeant qu'un badge payé | Afficher publiquement 🔶 |
| Audit physique tiers | ✅ Verified Supplier | ➕ absent (visite terrain hors plateforme) | Afficher badge « Visité » sur déclaration |
| **Protection acheteur (escrow)** | ✅ Trade Assurance | 🔶 La plateforme détient déjà l'acompte ; pas de workflow de litige formalisé | **Construire « Achat Protégé » (P1)** |
| Stats vendeurs publiques | ✅ | 🔶 données calculées côté admin (délai moyen expédition, taux de réponse) mais **non affichées publiquement** | **Publier (P1)** |
| Avis vérifiés | ✅ | ✅ Uniquement post-livraison, 1 avis/commande | ➕ Avis avec photos (P2) |
| Suivi vendeur / favoris | ✅ | 🔶 Favoris **produits** seulement | ➕ Follow boutique (P2) |

### 4.3 Découverte & espace acheteur
| Fonction | Alibaba | SIMCOVA | Action |
|---|---|---|---|
| Compte acheteur | ✅ obligatoire pour historique | ✅✅ **« Mes achats » sans compte par code email** — meilleur pour le marché ouest-africain | — |
| Suivi de commande | ✅ | ✅ Timeline 14 états + jeton signé 180 j | — |
| Historique navigation / recommandations | ✅ | ➕ | P2 |
| Messagerie archivée | ✅ chat temps réel | 🔶 asynchrone modérée (anti-contournement) | Chat temps réel = P2 |
| Recherche à facettes | ✅ | ✅ Prix/état/note/vendeur/ville/badge | — |
| Multi-devise / multi-langue | ✅ | ➕ FCFA/fr uniquement | P2 |

### 4.4 Ce que SIMCOVA a et qu'Alibaba n'a pas (ou moins)
- **Achat totalement sans compte** (Alibaba exige un compte pour tout).
- **Code email magique** pour l'historique acheteur cross-device.
- **Devis sur mesure avec fil sécurisé obligatoire** + blocage anti-contournement (téléphones,
  emails, WhatsApp) — chez Alibaba la négociation peut sortir de la plateforme.
- **Gouvernance configurable en direct** : règles RG-01→RG-10, TVA, commission, modération.
- **KYC chiffré AES-256-GCM avec purge programmée** et journal d'audit immuable.
- **Économie locale** : FCFA, mobile money (Orange/MTN/Wave) via JumiaPay, zones CÉDÉAO.

---

## 5. SPÉCIFICATIONS D'INTÉGRATION (détaillées)

### P0-A — Prix par paliers + MOQ (la brique prix n°1)

**Modèle de données** (cohérent avec le style JSON existant) :
```
products.price_tiers_json  TEXT  DEFAULT '[]'
-- [{ "minQty": 3,  "unitPrice": 17900000 },
--  { "minQty": 10, "unitPrice": 17200000 }]
products.moq               INTEGER NOT NULL DEFAULT 1
```
- Tri appliqué à l'enregistrement : minQty croissant, `minQty ≥ 2`, paliers sans chevauchement.
- `unitPrice` de chaque palier < prix de base (sinon refus).

**Moteur de règles (`rulesEngine.ts`)** :
```
resolveUnitPrice(product, qty, variant)
  1. variant.priceOverride   si variante
  2. dernier palier où qty ≥ minQty   sinon
  3. product.price
```
- `calculateOrderTotals` (serveur, autoritatif) et `estimateCartTotals` (client) utilisent la
  même fonction → **parité client/serveur garantie** (schéma de test existant).
- Nouvelle validation : `qty < product.moq` → rejet « MOQ : X unités minimum ».
- La **commission** reste calculée sur le sous-total réel après paliers ; la TVA sur HT.

**UI vendeur (formulaire produit)** : éditeur de lignes « À partir de N unités → prix » avec
ajout/suppression, validation visuelle des chevauchements.

**UI acheteur** :
- Fiche produit : tableau des paliers sous le prix (« 3+ : 17,9 M · 10+ : 17,2 M »), badge MOQ,
  prix unitaire **recalculé en direct** quand on change la quantité, incitation « +1 unité pour
  passer au palier X et économiser Y ».
- Carte catalogue : « dès XX FCFA / unité en lot de 3+ ».

**Endpoints touchés** : `POST/PUT /vendor/products` (validation paliers), `GET /products`,
`POST /orders` (MOQ + prix palier serveur uniquement).

**Effort estimé** : 1 session (backend + moteur + tests + UI).

### P0-B — RFQ « Publier une demande » (appel d'offres inversé)

**Modèle de données** :
```
buying_requests (
  id, buyer_name, buyer_email, title, description,
  category_id, quantity_label, budget_max, delivery_zone,
  status TEXT CHECK (status IN ('ouvert','close','converti')),
  email_verified_code TEXT,          -- propriété prouvée par code email (réutilise EXF-411)
  created_at, expires_at
)
buying_request_quotes (
  id, request_id → buying_requests, vendor_id → users,
  amount INTEGER, lead_time TEXT, message TEXT,
  status TEXT CHECK (status IN ('envoye','accepte','refuse')),
  created_at
)
```

**Flux** :
1. Acheteur publie depuis une page publique « Demander un devis » (nom, email, besoin, qty,
   budget, zone) — sans compte ; l'email devient la clé (même mécanique que « Mes achats »).
2. Notification (outbox + SSE) à **tous les vendeurs certifiés de la catégorie**.
3. Chaque vendeur répond depuis son espace : montant, délai, message (anti-contournement
   appliqué au message).
4. L'acheteur reçoit chaque offre par email + les compare dans « Mes achats » (nouvel onglet
   « Mes demandes »).
5. « Accepter une offre » → crée une **commande mode `quote`** existante pré-remplie au montant
   accepté → le workflow acompte/solde/livraison actuel prend le relais.
6. Clôture automatique à deadline ; les autres offres passent en « refusé ».

**Garde-fous** : RFQ modéré (mêmes filtres que la messagerie), quota de demandes ouvertes par
email (3) contre le spam, taux de réponse vendeur affiché.

**Effort estimé** : 1,5–2 sessions (2 tables, 5 endpoints, 2 vues acheteur/vendeur, tests).

### P1-A — « Achat Protégé SIMCOVA » (équivalent Trade Assurance)

SIMCOVA est **déjà l'escrow de fait** : elle encaisse l'acompte et confirme le solde. Il manque
le workflow de litige :
```
disputes (id, order_id, opened_by buyer/vendor, reason, status
  CHECK (status IN ('ouvert','mediation','rembourse_acheteur','clos_vendeur')),
  created_at, resolved_at, resolved_by)
```
- Fenêtre : litige ouvrable **30 jours après l'événement `livree`**.
- Effet : reversement vendeur (`vendor_payouts` en attente) **gelé** pendant le litige ;
  médiation admin (décision → remboursement acheteur existant OU clôture en faveur du vendeur).
- Badge « 🛡 Achat Protégé » affiché sur les commandes éligibles (acompte détenu par la
  plateforme).
**Effort estimé** : 1 session.

### P1-B — Stats vendeurs publiques (équivalent Verified/Gold)

Les données existent déjà dans l'admin — il suffit de les **exposer** :
- Taux de réponse messagerie (messages répondus / reçus, 30 j)
- Délai moyen expédition (déjà calculé dans `getAdminAnalytics` → à décliner par vendeur)
- Ancienneté (`users.created_at`), ventes confirmées (`salesCount` ✅), note ✅
Affichage : carte fiche boutique + en-tête fiche produit, avec badges :
« ✔ Certifié KYC », « 🏢 Vérifié sur site » (déclaration admin), « ⚡ Expédie en X j en moyenne ».
**Effort estimé** : ½ session (1 endpoint public + UI).

### P1-C — Contre-offre prix structurée (« Proposer mon prix »)
- Bouton sur la fiche produit : acheteur saisit **quantité + prix cible** + message →
  thread créé avec offre encodée.
- Vendeur : **Accepter** → génère une commande quote au montant accepté (réutilise
  `quote-offer` + `pay-quote`) ; **Contre-proposer** → nouveau montant ; **Refuser**.
- Réutilise le moteur de devis existant — c'est une surcouche du messaging.
**Effort estimé** : 1 session.

### P2 — Différés consciemment
- Avis avec photos, follow boutique + alertes, comparateur 5 produits, recommandations,
  chat temps réel (le SSE existe déjà comme transport), multi-devise/multi-langue,
  intégration fret/loueurs porte-char, « échantillon » adapté en « inspection/démo sur site ».

---

## 6. Ce qui ne s'applique PAS (ou différemment) à SIMCOVA

| Mécanisme Alibaba | Pourquoi ne pas copier tel quel |
|---|---|
| MOQ à 500–2 000 pièces | Le marché SIMCOVA = équipements lourds à l'unité (tracteur, groupe électrogène). Le MOQ garde du sens sur les **consommables/pièces** (filtres, dents de herse, pneus) → MOQ optionnel par produit |
| Incoterms maritimes EXW/FOB/CIF | Remplacés par les **zones de livraison forfaitaires** CÉDÉAO déjà en place + enlèvement sur site à ajouter |
| Lettre de Crédit bancaire | Remplacée par **virement confirmé vendeur** (déjà implémenté, seuil 5 M FCFA) |
| Gold Supplier payant | SIMCOVA = certification par **KYC réel + décision admin**, pas un badge acheté — argument commercial |
| Compte acheteur obligatoire | Refusé par design : « Mes achats » par code email est l'avantage concurrentiel |

---

## 7. Feuille de route recommandée

| Priorité | Brique | Pourquoi | Effort |
|---|---|---|---|
| **P0** | Paliers de prix + MOQ | Le mécanisme prix signature d'Alibaba ; ↑ panier moyen 18–25 % ; tout le reste s'y greffe | 1 session |
| **P0** | RFQ « Publier une demande » | Le cœur B2B Alibaba ; inverse la dynamique acheteur/vendeurs | 1,5–2 sessions |
| **P1** | Achat Protégé (litiges + escrow formalisé) | Confiance = taux de conversion ; l'escrow de fait existe déjà | 1 session |
| **P1** | Stats vendeurs publiques | Données déjà calculées — visibilité seulement | ½ session |
| **P1** | Contre-offre prix structurée | Formalise la négociation qui se fait déjà de facto | 1 session |
| **P2** | Photos d'avis, follow boutique, comparateur, reco, chat live, multi-devise | Confort | Différé |

**Règle d'or transversale** : chaque brique reste **server-authoritative** (prix paliers, MOQ,
offres recalculés côté serveur dans `rulesEngine`, parité client/serveur testée), **configurable
par l'admin** (paliers activables via une règle RG-11 « Prix par volume » par exemple), et
**modérée** (RFQ/messages sous anti-contournement).

---

## 8. Sources (recherche web, déc. 2026)

- [MOQ Tiers & Bulk Pricing — Seller Alibaba](https://seller.alibaba.com/blogs/2026/southeast-asia/building-real-estate/moq-tiers-bulk-pricing-negotiation-guide-alibaba-b2b)
- [MOQ Tiers Explained 2026 — Seller Alibaba](https://seller.alibaba.com/blogs/2026/southeast-asia/procurement-agent/moq-tiers-analysis-guide-alibaba-b2b)
- [How Alibaba B2B Works](https://smartbuy.alibaba.com/b2b/how-does-alibaba-b2b-work)
- [Alibaba MOQ Explained — KingSourcing](https://kingsourcingroup.com/alibaba-moq-explained-how-to-get-a-lower-minimum-order-quantity)
- [MOQ Meaning — Hisourcing](https://www.hisourcing.com/moq-meaning)
- [RFQ Alibaba](https://rfq.alibaba.com/rfq.html)
- [Guide RFQ — Refundy](https://en.blog.refundy.co/alibaba-rfq-guide)
- [RFQ in B2B Procurement — Alibaba](https://www.alibaba.com/resources/rfq-in-b2b-procurement.html)
- [Trade Assurance](https://tradeassurance.alibaba.com)
- [Trade Assurance claims — Importivity](https://importivity.com/blog/alibaba-trade-assurance)
- [How Sourcing Works — Buyer Alibaba](https://buyer.alibaba.com/page/HowItWorks/Page.html)
- [Gold vs Verified vs Assessed — TradeAiders](https://www.tradeaiders.com/alibaba-gold-vs-verified-vs-assessed-supplier-badges-what-they-actually-mean.html)
- [How to Verify an Alibaba Supplier — Procubility](https://procubility.com/verify-alibaba-supplier)
- [Buying Guide — StartupBros](https://startupbros.com/alibaba-buying-guide)
- [Sourcing from Alibaba — Wise](https://wise.com/us/blog/sourcing-from-alibaba)
