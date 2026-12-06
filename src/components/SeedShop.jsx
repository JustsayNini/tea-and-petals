import { useState } from 'react';
import './Components.css';

import rooibosSell from '../assets/crops/herbs/rooibos/sell.png';
import blackTeaSell from '../assets/crops/herbs/blackTea/sell.png';
import peppermintSell from '../assets/crops/herbs/peppermint/sell.png';
import lemonBalmSell from '../assets/crops/herbs/lemonBalm/sell.png';

import lavenderSell from '../assets/crops/flowers/lavenders/sell.png';
import daisiesSell from '../assets/crops/flowers/daisies/sell.png';
import rosesSell from '../assets/crops/flowers/roses/sell.png';
import tulipsSell from '../assets/crops/flowers/tulips/sell.png';

const COIN_ICON_PLACEHOLDER = null;

const HERB_SEEDS = [
  { key: 'rooibos', name: 'Rooibos Seeds', unlockPrice: 60, packPrice: 15, icon: rooibosSell },
  { key: 'blackTea', name: 'Black Tea Seeds', unlockPrice: 120, packPrice: 22, icon: blackTeaSell },
  { key: 'peppermint', name: 'Peppermint Seeds', unlockPrice: 240, packPrice: 30, icon: peppermintSell },
  { key: 'lemonBalm', name: 'Lemon Balm Seeds', unlockPrice: 420, packPrice: 40, icon: lemonBalmSell },
];

const FLOWER_SEEDS = [
  { key: 'lavender', name: 'Lavender Seeds', unlockPrice: 80, packPrice: 20, icon: lavenderSell },
  { key: 'daisies', name: 'Daisy Seeds', unlockPrice: 160, packPrice: 28, icon: daisiesSell },
  { key: 'roses', name: 'Rose Seeds', unlockPrice: 300, packPrice: 38, icon: rosesSell },
  { key: 'tulips', name: 'Tulip Seeds', unlockPrice: 520, packPrice: 50, icon: tulipsSell },
];

const SeedShop = ({
  coins,
  setCoins,
  seeds,
  setSeeds,
  unlockedHerbs,
  setUnlockedHerbs,
  unlockedFlowers,
  setUnlockedFlowers,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState('herbs');
  const [notice, setNotice] = useState('');

  const itemsList = activeTab === 'herbs' ? HERB_SEEDS : FLOWER_SEEDS;
  const unlockedMap = activeTab === 'herbs' ? unlockedHerbs : unlockedFlowers;

  const handleSeedAction = (seed) => {
    const isUnlocked = unlockedMap[seed.key];
    const cost = isUnlocked ? seed.packPrice : seed.unlockPrice;

    if (coins < cost) {
      setNotice('Not enough coins!');
      return;
    }

    setCoins((prev) => prev - cost);

    if (!isUnlocked) {
      if (activeTab === 'herbs') {
        setUnlockedHerbs((prev) => ({ ...prev, [seed.key]: true }));
      } else {
        setUnlockedFlowers((prev) => ({ ...prev, [seed.key]: true }));
      }
      setSeeds((prev) => ({
        ...prev,
        [seed.key]: (prev[seed.key] || 0) + 10,
      }));
      setNotice(`Unlocked ${seed.name} (+10 seeds)!`);
    } else {
      setSeeds((prev) => ({
        ...prev,
        [seed.key]: (prev[seed.key] || 0) + 10,
      }));
      setNotice(`Bought 10 ${seed.name}!`);
    }
  };

  return (
    <div className="seedShopOverlay" onClick={onClose}>
      <div className="seedShopModal" onClick={(e) => e.stopPropagation()}>
        <div className="seedShopHeader">
          <h2>Seed Shop</h2>
          <button className="seedShopCloseBtn" onClick={onClose}>
            X
          </button>
        </div>

        <div className="seedShopTabs">
          <button
            className={`seedTabBtn ${activeTab === 'herbs' ? 'activeTab' : ''}`}
            onClick={() => {
              setActiveTab('herbs');
              setNotice('');
            }}
          >
            Herbs
          </button>
          <button
            className={`seedTabBtn ${activeTab === 'flowers' ? 'activeTab' : ''}`}
            onClick={() => {
              setActiveTab('flowers');
              setNotice('');
            }}
          >
            Flowers
          </button>
        </div>

        {notice && <div className="seedShopNotice">{notice}</div>}

        <div className="seedShopList">
          {itemsList.map((seed) => {
            const isUnlocked = unlockedMap[seed.key];
            const cost = isUnlocked ? seed.packPrice : seed.unlockPrice;
            const canAfford = coins >= cost;
            const ownedSeeds = seeds[seed.key] || 0;

            return (
              <button
                key={seed.key}
                onClick={() => handleSeedAction(seed)}
                className={`seedShopRow ${!canAfford ? 'cannotAfford' : ''} ${
                  !isUnlocked ? 'lockedSeedRow' : ''
                }`}
              >
                <div className="seedRowLeft">
                  <img
                    src={seed.icon}
                    alt={seed.name}
                    className="seedShopItemIcon"
                  />
                  <div className="seedRowTitleGroup">
                    <span className="seedShopItemName">{seed.name}</span>
                    <span className="seedShopSubtext">
                      {isUnlocked
                        ? `+10 Seeds (In bag: ${ownedSeeds})`
                        : 'Unlock Crop + 10 Seeds'}
                    </span>
                  </div>
                </div>

                <div className="seedRowRight">
                  <span className="seedShopActionTag">
                    {isUnlocked ? '10x' : 'Unlock'}
                  </span>
                  <span className="seedShopPrice">{cost}</span>
                  {COIN_ICON_PLACEHOLDER ? (
                    <img
                      src={COIN_ICON_PLACEHOLDER}
                      alt="Coin"
                      className="seedShopCoinIcon"
                    />
                  ) : (
                    <span className="coinPlaceholder" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SeedShop;