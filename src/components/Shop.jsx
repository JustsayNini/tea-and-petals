import { useState, useEffect } from 'react';
import './Components.css';

import rooibosSell from '../assets/crops/herbs/rooibos/sell.png';
import blackTeaSell from '../assets/crops/herbs/blackTea/sell.png';
import peppermintSell from '../assets/crops/herbs/peppermint/sell.png';
import lemonBalmSell from '../assets/crops/herbs/lemonBalm/sell.png';

import lavenderSell from '../assets/crops/flowers/lavenders/sell.png';
import daisiesSell from '../assets/crops/flowers/daisies/sell.png';
import rosesSell from '../assets/crops/flowers/roses/sell.png';
import tulipsSell from '../assets/crops/flowers/tulips/sell.png';

import shopBg from '../assets/backgrounds/shopBackground.png';

import benedictImg from '../assets/characters/customers/benedict.png';
import elijahImg from '../assets/characters/customers/elijah.png';
import ilianaImg from '../assets/characters/customers/iliana.png';
import kianaImg from '../assets/characters/customers/kiana.png';
import shellyImg from '../assets/characters/customers/shelly.png';
import taylorImg from '../assets/characters/customers/taylor.png';
import thatoImg from '../assets/characters/customers/thato.png';
import vladImg from '../assets/characters/customers/vlad.png';
import woobinImg from '../assets/characters/customers/woobin.png';

import rooibosTin from '../assets/items/rooibosTin.png';
import blackTeaTin from '../assets/items/blackTeaTin.png';
import peppermintTin from '../assets/items/peppermintTin.png';
import lemonBalmTin from '../assets/items/lemonBalmTin.png';

import lavenderVase from '../assets/items/lavenderVase.png';
import daisiesVase from '../assets/items/daisiesVase.png';
import rosesVase from '../assets/items/rosesVase.png';
import tulipsVase from '../assets/items/tulipsVase.png';

import coinImg from '../assets/items/coin.png';

const SHOP_BG_IMAGE = shopBg;

const CUSTOMER_SPRITES = [
  { id: 'cust1', name: 'Benedict', image: benedictImg, color: '#d97757' },
  { id: 'cust2', name: 'Elijah', image: elijahImg, color: '#5c8a68' },
  { id: 'cust3', name: 'Iliana', image: ilianaImg, color: '#8a6496' },
  { id: 'cust4', name: 'Kiana', image: kianaImg, color: '#577fa8' },
  { id: 'cust5', name: 'Shelly', image: shellyImg, color: '#c97a63' },
  { id: 'cust6', name: 'Taylor', image: taylorImg, color: '#6b8e78' },
  { id: 'cust7', name: 'Thato', image: thatoImg, color: '#9c6b8e' },
  { id: 'cust8', name: 'Vlad', image: vladImg, color: '#4f6d8a' },
  { id: 'cust9', name: 'Woobin', image: woobinImg, color: '#b5835a' },
];

const TEA_CAN_IMAGES = {
  rooibos: rooibosTin,
  blackTea: blackTeaTin,
  peppermint: peppermintTin,
  lemonBalm: lemonBalmTin,
};

const TEA_MUG_IMAGES = {
  rooibos: null,
  blackTea: null,
  peppermint: null,
  lemonBalm: null,
};

const FLOWER_VASE_IMAGES = {
  lavender: lavenderVase,
  daisies: daisiesVase,
  roses: rosesVase,
  tulips: tulipsVase,
};

const TEA_MENU = [
  { key: 'rooibos', type: 'tea', label: 'Rooibos Tea', price: 15, prepTime: 7000, icon: rooibosSell },
  { key: 'blackTea', type: 'tea', label: 'Black Tea', price: 22, prepTime: 9100, icon: blackTeaSell },
  { key: 'peppermint', type: 'tea', label: 'Peppermint Tea', price: 30, prepTime: 11830, icon: peppermintSell },
  { key: 'lemonBalm', type: 'tea', label: 'Lemon Balm Tea', price: 40, prepTime: 15379, icon: lemonBalmSell },
];

const FLOWER_MENU = [
  { key: 'lavender', type: 'flower', label: 'Lavender Bouquet', price: 20, prepTime: 7000, icon: lavenderSell },
  { key: 'daisies', type: 'flower', label: 'Daisy Bouquet', price: 30, prepTime: 9100, icon: daisiesSell },
  { key: 'roses', type: 'flower', label: 'Rose Bouquet', price: 42, prepTime: 11830, icon: rosesSell },
  { key: 'tulips', type: 'flower', label: 'Tulip Bouquet', price: 55, prepTime: 15379, icon: tulipsSell },
];

const Shop = ({
  inventory,
  setInventory,
  setCoins,
  unlockedHerbs,
  unlockedFlowers,
}) => {
  const [deskMode, setDeskMode] = useState('tea');
  const [customer, setCustomer] = useState(null);
  const [order, setOrder] = useState(null);
  const [customerStatus, setCustomerStatus] = useState('waiting');
  const [craftingItem, setCraftingItem] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [readyItem, setReadyItem] = useState(null);
  const [servedItem, setServedItem] = useState(null);
  const [shopNotice, setShopNotice] = useState('');

  const spawnCustomer = () => {
    const availableTeas = TEA_MENU.filter((tea) => unlockedHerbs[tea.key]);
    const availableFlowers = FLOWER_MENU.filter(
      (flower) => unlockedFlowers && unlockedFlowers[flower.key]
    );
    const fullMenu = [...availableTeas, ...availableFlowers];
    const pool = fullMenu.length > 0 ? fullMenu : [TEA_MENU[0]];

    const chosenOrder = pool[Math.floor(Math.random() * pool.length)];
    const chosenPerson =
      CUSTOMER_SPRITES[Math.floor(Math.random() * CUSTOMER_SPRITES.length)];

    setCustomer(chosenPerson);
    setOrder(chosenOrder);
    setCustomerStatus('waiting');
    setServedItem(null);
    setShopNotice('');
  };

  useEffect(() => {
    const initialTimer = setTimeout(() => {
      spawnCustomer();
    }, 600);
    return () => clearTimeout(initialTimer);
  }, []);

  const handleTapStation = (item) => {
    const isUnlocked =
      item.type === 'tea'
        ? unlockedHerbs[item.key]
        : unlockedFlowers && unlockedFlowers[item.key];

    if (!isUnlocked) return;

    if (craftingItem || readyItem) {
      setShopNotice('Finish or discard the order on the counter first!');
      return;
    }

    if ((inventory[item.key] || 0) <= 0) {
      setShopNotice(`No ${item.label} harvests left in your basket!`);
      return;
    }

    setShopNotice('');
    setInventory((prev) => ({
      ...prev,
      [item.key]: prev[item.key] - 1,
    }));
    setCraftingItem(item);
    setSecondsLeft(Math.ceil(item.prepTime / 1000));
  };

  useEffect(() => {
    if (!craftingItem) return;

    const countdown = setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    const finishTimer = setTimeout(() => {
      setReadyItem(craftingItem);
      setCraftingItem(null);
      setSecondsLeft(0);
    }, craftingItem.prepTime);

    return () => {
      clearInterval(countdown);
      clearTimeout(finishTimer);
    };
  }, [craftingItem]);

  const handleServeItem = () => {
    if (!readyItem || !customer || customerStatus !== 'waiting') return;

    if (readyItem.key !== order.key) {
      setShopNotice(`They asked for a ${order.label}, not a ${readyItem.label}!`);
      return;
    }

    setShopNotice('');
    setServedItem(readyItem);
    setReadyItem(null);
    setCustomerStatus('thanked');
    setCoins((prev) => prev + order.price);
  };

  const handleDiscardItem = () => {
    if (!readyItem) return;
    setReadyItem(null);
    setShopNotice('');
  };

  useEffect(() => {
    if (customerStatus !== 'thanked') return;
    const nextCustomerTimer = setTimeout(() => {
      setCustomer(null);
      setOrder(null);
      setServedItem(null);
      setTimeout(() => {
        spawnCustomer();
      }, 900);
    }, 2200);
    return () => clearTimeout(nextCustomerTimer);
  }, [customerStatus]);

  const currentMenu = deskMode === 'tea' ? TEA_MENU : FLOWER_MENU;

  return (
    <div
      className="ShopContainer"
      style={SHOP_BG_IMAGE ? { backgroundImage: `url(${SHOP_BG_IMAGE})` } : {}}
    >
      <div className="shopCustomerZone">
        {customer && (
          <div className="customerWrapper">
            <div className="orderBubble">
              {customerStatus === 'waiting' && order && (
                <span>May I please have a {order.label}?</span>
              )}
              {customerStatus === 'thanked' && (
                <span className="thankedOrderText">
                  Thank you so much! +
                  <img src={coinImg} alt="Coin" className="bubbleCoinIcon" />
                  {order?.price}
                </span>
              )}
            </div>

            <div className="customerCounterRow">
              {customer.image ? (
                <div className="customerSpriteBox">
                  <img
                    src={customer.image}
                    alt={customer.name}
                    className="customerSprite"
                  />
                </div>
              ) : (
                <div
                  className="customerPlaceholder"
                  style={{ backgroundColor: customer.color }}
                >
                  <span>{customer.name}</span>
                </div>
              )}

              {servedItem && (
                <div className="servedCupSpot">
                  {servedItem.type === 'flower' ? (
                    <img
                      src={servedItem.icon}
                      alt={servedItem.label}
                      className="bouquetSprite"
                    />
                  ) : (
                    <img
                      src={TEA_MUG_IMAGES[servedItem.key] || servedItem.icon}
                      alt={servedItem.label}
                      className="mugSprite"
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {shopNotice && <div className="shopNotice">{shopNotice}</div>}

      <div className="shopDesk">
        <button
          className="deskSwitchBtn"
          onClick={() =>
            setDeskMode((prev) => (prev === 'tea' ? 'flower' : 'tea'))
          }
        >
          <span>{deskMode === 'tea' ? 'Tea Desk' : 'Flower Desk'}</span>
          <small>Switch</small>
        </button>

        <div className="teaCansRow">
          {currentMenu.map((item) => {
            const unlocked =
              item.type === 'tea'
                ? unlockedHerbs[item.key]
                : unlockedFlowers && unlockedFlowers[item.key];
            const stockAvailable = inventory[item.key] || 0;

            return (
              <button
                key={item.key}
                disabled={!unlocked}
                onClick={() => handleTapStation(item)}
                className={`teaCanBtn ${!unlocked ? 'lockedCan' : ''} ${
                  stockAvailable === 0 && unlocked ? 'emptyCan' : ''
                }`}
              >
                <span className="canStockBadge">x{stockAvailable}</span>

                {item.type === 'tea' ? (
                  TEA_CAN_IMAGES[item.key] ? (
                    <img
                      src={TEA_CAN_IMAGES[item.key]}
                      alt={item.label}
                      className="teaCanSprite"
                    />
                  ) : (
                    <div className="teaCanPlaceholder">
                      <img src={item.icon} alt={item.label} className="canLogo" />
                    </div>
                  )
                ) : FLOWER_VASE_IMAGES[item.key] ? (
                  <img
                    src={FLOWER_VASE_IMAGES[item.key]}
                    alt={item.label}
                    className="teaCanSprite"
                  />
                ) : (
                  <div className="flowerVasePlaceholder">
                    <img src={item.icon} alt={item.label} className="vaseFlower" />
                  </div>
                )}

                <span className="canLabel">
                  {unlocked ? item.label : 'Locked'}
                </span>
              </button>
            );
          })}
        </div>

        <div className="prepStation">
          {!craftingItem && !readyItem && (
            <div className="prepHint">
              {deskMode === 'tea'
                ? 'Tap a tea tin to brew'
                : 'Tap a vase to wrap'}
            </div>
          )}

          {craftingItem && (
            <div className="brewingBox">
              <div className="steamDots">
                {craftingItem.type === 'tea' ? '~ ~ ~' : '* * *'}
              </div>

              {craftingItem.type === 'tea' ? (
                <img
                  src={TEA_MUG_IMAGES[craftingItem.key] || craftingItem.icon}
                  alt={craftingItem.label}
                  className="mugSprite brewingPulse"
                />
              ) : (
                <img
                  src={craftingItem.icon}
                  alt={craftingItem.label}
                  className="bouquetSprite brewingPulse"
                />
              )}

              <span>
                {craftingItem.type === 'tea'
                  ? `Brewing (${secondsLeft}s)...`
                  : `Wrapping (${secondsLeft}s)...`}
              </span>
            </div>
          )}

          {readyItem && (
            <div className="readyMugBox">
              {readyItem.type === 'flower' ? (
                <img
                  src={readyItem.icon}
                  alt={readyItem.label}
                  className="bouquetSprite"
                />
              ) : (
                <img
                  src={TEA_MUG_IMAGES[readyItem.key] || readyItem.icon}
                  alt={readyItem.label}
                  className="mugSprite"
                />
              )}

              <div className="readyActions">
                <button className="serveTickBtn" onClick={handleServeItem}>
                  ✓
                </button>
                <button className="discardCrossBtn" onClick={handleDiscardItem}>
                  ✕
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;