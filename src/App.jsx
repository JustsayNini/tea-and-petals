import { useState, useEffect } from "react";
import Menu from "./components/Menu";
import Garden from "./components/Garden";
import Shop from "./components/Shop";
import SeedShop from "./components/SeedShop";
import './components/Components.css';
import './responsive.css';
import CoinsImage from './assets/items/coins.png';

const STORAGE_KEY = 'teaGardenSaveData_v1';

const DEFAULT_SAVE = {
  coins: 50,
  farmerGender: 'Female',
  unlockedHerbs: {
    rooibos: true,
    blackTea: false,
    peppermint: false,
    lemonBalm: false,
  },
  unlockedFlowers: {
    lavender: true,
    daisies: false,
    roses: false,
    tulips: false,
  },
  seeds: {
    rooibos: 10,
    blackTea: 0,
    peppermint: 0,
    lemonBalm: 0,
    lavender: 10,
    daisies: 0,
    roses: 0,
    tulips: 0,
  },
  inventory: {
    peppermint: 0,
    blackTea: 0,
    lemonBalm: 0,
    rooibos: 0,
    lavender: 0,
    daisies: 0,
    roses: 0,
    tulips: 0,
  },
};

const loadSavedData = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SAVE;
    const parsed = JSON.parse(raw);
    return {
      coins: typeof parsed.coins === 'number' ? parsed.coins : DEFAULT_SAVE.coins,
      farmerGender: parsed.farmerGender || DEFAULT_SAVE.farmerGender,
      unlockedHerbs: { ...DEFAULT_SAVE.unlockedHerbs, ...parsed.unlockedHerbs },
      unlockedFlowers: { ...DEFAULT_SAVE.unlockedFlowers, ...parsed.unlockedFlowers },
      seeds: { ...DEFAULT_SAVE.seeds, ...parsed.seeds },
      inventory: { ...DEFAULT_SAVE.inventory, ...parsed.inventory },
    };
  } catch {
    return DEFAULT_SAVE;
  }
};

export default function App() {
  const initialData = loadSavedData();

  const [currentScreen, setCurrentScreen] = useState('MENU');
  const [coins, setCoins] = useState(initialData.coins);
  const [farmerGender, setFarmerGender] = useState(initialData.farmerGender);
  const [basketOpen, setBasketOpen] = useState(false);
  const [seedShopOpen, setSeedShopOpen] = useState(false);

  const [unlockedHerbs, setUnlockedHerbs] = useState(initialData.unlockedHerbs);
  const [unlockedFlowers, setUnlockedFlowers] = useState(initialData.unlockedFlowers);
  const [seeds, setSeeds] = useState(initialData.seeds);
  const [inventory, setInventory] = useState(initialData.inventory);

  useEffect(() => {
    const dataToSave = {
      coins,
      farmerGender,
      unlockedHerbs,
      unlockedFlowers,
      seeds,
      inventory,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  }, [coins, farmerGender, unlockedHerbs, unlockedFlowers, seeds, inventory]);

  const handleResetGame = () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('teaGardenPlots_v1');
    setCoins(DEFAULT_SAVE.coins);
    setFarmerGender(DEFAULT_SAVE.farmerGender);
    setUnlockedHerbs(DEFAULT_SAVE.unlockedHerbs);
    setUnlockedFlowers(DEFAULT_SAVE.unlockedFlowers);
    setSeeds(DEFAULT_SAVE.seeds);
    setInventory(DEFAULT_SAVE.inventory);
  };

  const totalItems = Object.values(inventory).reduce((sum, count) => sum + count, 0);

  return (
    <div className="game-container">
      {currentScreen !== 'MENU' && (
        <header className="hud">
          <div className="coins">
            <img src={CoinsImage} alt="Coins" className="coinImage" />
            <span>{coins}</span>
          </div>

          <div className="nav-buttons">
            <button onClick={() => setCurrentScreen('GARDEN')}>Garden</button>
            <button onClick={() => setCurrentScreen('SHOP')}>Store Front</button>
            <button
              onClick={() => {
                setBasketOpen(false);
                setSeedShopOpen(true);
              }}
            >
              Buy Seeds
            </button>
            <button onClick={() => setBasketOpen(!basketOpen)}>
              Basket ({totalItems})
            </button>
            <button
              onClick={() =>
                setFarmerGender((prev) => (prev === 'Female' ? 'Male' : 'Female'))
              }
            >
              {farmerGender}
            </button>
            <button onClick={() => setCurrentScreen('MENU')}>Menu</button>
          </div>

          {basketOpen && (
            <div className="basketPopup">
              <div className="basketHeader">
                <span>Harvest Basket</span>
                <button onClick={() => setBasketOpen(false)}>X</button>
              </div>
              <div className="basketGrid">
                {Object.entries(inventory).map(([cropKey, amount]) => (
                  <div key={cropKey} className="basketItem">
                    <span>{cropKey}</span>
                    <span>x{amount}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </header>
      )}

      <main className="screen-content">
        {currentScreen === 'MENU' && (
          <Menu
            setCurrentScreen={setCurrentScreen}
            onResetGame={handleResetGame}
          />
        )}

        {currentScreen === 'GARDEN' && (
          <Garden
            inventory={inventory}
            setInventory={setInventory}
            seeds={seeds}
            setSeeds={setSeeds}
            unlockedHerbs={unlockedHerbs}
            unlockedFlowers={unlockedFlowers}
            farmerGender={farmerGender}
          />
        )}

        {currentScreen === 'SHOP' && (
          <Shop
            inventory={inventory}
            setInventory={setInventory}
            coins={coins}
            setCoins={setCoins}
            unlockedHerbs={unlockedHerbs}
            unlockedFlowers={unlockedFlowers}
          />
        )}
      </main>

      {seedShopOpen && currentScreen !== 'MENU' && (
        <SeedShop
          coins={coins}
          setCoins={setCoins}
          seeds={seeds}
          setSeeds={setSeeds}
          unlockedHerbs={unlockedHerbs}
          setUnlockedHerbs={setUnlockedHerbs}
          unlockedFlowers={unlockedFlowers}
          setUnlockedFlowers={setUnlockedFlowers}
          onClose={() => setSeedShopOpen(false)}
        />
      )}
    </div>
  );
}