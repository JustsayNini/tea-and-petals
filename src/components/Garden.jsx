import { useState, useEffect } from 'react';
import './Components.css';

import femaleFront from '../assets/characters/farmer/Female/frontFacing.png';
import femaleWaterLeft from '../assets/characters/farmer/Female/wateringLeft.png';
import femaleWaterRight from '../assets/characters/farmer/Female/wateringRight.png';
import maleFront from '../assets/characters/farmer/Male/frontFacing.png';
import maleWaterLeft from '../assets/characters/farmer/Male/wateringLeft.png';
import maleWaterRight from '../assets/characters/farmer/Male/wateringRight.png';

import rooibosSprout from '../assets/crops/herbs/rooibos/sprout.png';
import rooibosMiddle from '../assets/crops/herbs/rooibos/middle.png';
import rooibosHarvest from '../assets/crops/herbs/rooibos/harvest.png';
import rooibosSell from '../assets/crops/herbs/rooibos/sell.png';

import blackTeaSprout from '../assets/crops/herbs/blackTea/sprout.png';
import blackTeaMiddle from '../assets/crops/herbs/blackTea/middle.png';
import blackTeaHarvest from '../assets/crops/herbs/blackTea/harvest.png';
import blackTeaSell from '../assets/crops/herbs/blackTea/sell.png';

import peppermintSprout from '../assets/crops/herbs/peppermint/sprout.png';
import peppermintMiddle from '../assets/crops/herbs/peppermint/middle.png';
import peppermintHarvest from '../assets/crops/herbs/peppermint/harvest.png';
import peppermintSell from '../assets/crops/herbs/peppermint/sell.png';

import lemonBalmSprout from '../assets/crops/herbs/lemonBalm/sprout.png';
import lemonBalmMiddle from '../assets/crops/herbs/lemonBalm/middle.png';
import lemonBalmHarvest from '../assets/crops/herbs/lemonBalm/harvest.png';
import lemonBalmSell from '../assets/crops/herbs/lemonBalm/sell.png';

import lavenderSprout from '../assets/crops/flowers/lavenders/sprout.png';
import lavenderMiddle from '../assets/crops/flowers/lavenders/middle.png';
import lavenderHarvest from '../assets/crops/flowers/lavenders/harvest.png';
import lavenderSell from '../assets/crops/flowers/lavenders/sell.png';

import daisiesSprout from '../assets/crops/flowers/daisies/sprout.png';
import daisiesMiddle from '../assets/crops/flowers/daisies/middle.png';
import daisiesHarvest from '../assets/crops/flowers/daisies/harvest.png';
import daisiesSell from '../assets/crops/flowers/daisies/sell.png';

import rosesSprout from '../assets/crops/flowers/roses/sprout.png';
import rosesMiddle from '../assets/crops/flowers/roses/middle.png';
import rosesHarvest from '../assets/crops/flowers/roses/harvest.png';
import rosesSell from '../assets/crops/flowers/roses/sell.png';

import tulipsSprout from '../assets/crops/flowers/tulips/sprout.png';
import tulipsMiddle from '../assets/crops/flowers/tulips/middle.png';
import tulipsHarvest from '../assets/crops/flowers/tulips/harvest.png';
import tulipsSell from '../assets/crops/flowers/tulips/sell.png';

const PLOTS_STORAGE_KEY = 'teaGardenPlots_v1';

const DEFAULT_PLOTS = [
  { id: 0, crop: null, stage: 'empty', plantedAt: null },
  { id: 1, crop: null, stage: 'empty', plantedAt: null },
  { id: 2, crop: null, stage: 'empty', plantedAt: null },
  { id: 3, crop: null, stage: 'empty', plantedAt: null },
  { id: 4, crop: null, stage: 'empty', plantedAt: null },
  { id: 5, crop: null, stage: 'empty', plantedAt: null },
  { id: 6, crop: null, stage: 'empty', plantedAt: null },
  { id: 7, crop: null, stage: 'empty', plantedAt: null },
  { id: 8, crop: null, stage: 'empty', plantedAt: null },
];

const CROPS = {
  rooibos: { label: 'Rooibos', growTime: 10000, sprout: rooibosSprout, middle: rooibosMiddle, harvest: rooibosHarvest, sell: rooibosSell },
  blackTea: { label: 'Black Tea', growTime: 13000, sprout: blackTeaSprout, middle: blackTeaMiddle, harvest: blackTeaHarvest, sell: blackTeaSell },
  peppermint: { label: 'Peppermint', growTime: 16900, sprout: peppermintSprout, middle: peppermintMiddle, harvest: peppermintHarvest, sell: peppermintSell },
  lemonBalm: { label: 'Lemon Balm', growTime: 21970, sprout: lemonBalmSprout, middle: lemonBalmMiddle, harvest: lemonBalmHarvest, sell: lemonBalmSell },
  lavender: { label: 'Lavender', growTime: 10000, sprout: lavenderSprout, middle: lavenderMiddle, harvest: lavenderHarvest, sell: lavenderSell },
  daisies: { label: 'Daisies', growTime: 13000, sprout: daisiesSprout, middle: daisiesMiddle, harvest: daisiesHarvest, sell: daisiesSell },
  roses: { label: 'Roses', growTime: 16900, sprout: rosesSprout, middle: rosesMiddle, harvest: rosesHarvest, sell: rosesSell },
  tulips: { label: 'Tulips', growTime: 21970, sprout: tulipsSprout, middle: tulipsMiddle, harvest: tulipsHarvest, sell: tulipsSell },
};

const HERB_KEYS = ['rooibos', 'blackTea', 'peppermint', 'lemonBalm'];
const FLOWER_KEYS = ['lavender', 'daisies', 'roses', 'tulips'];

const loadSavedPlots = () => {
  try {
    const raw = localStorage.getItem(PLOTS_STORAGE_KEY);
    if (!raw) return DEFAULT_PLOTS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length !== 9) return DEFAULT_PLOTS;
    return parsed;
  } catch {
    return DEFAULT_PLOTS;
  }
};

const Garden = ({
  setInventory,
  seeds,
  setSeeds,
  unlockedHerbs,
  unlockedFlowers,
  farmerGender,
}) => {
  const [plots, setPlots] = useState(loadSavedPlots);
  const [selectedSeed, setSelectedSeed] = useState('rooibos');
  const [isWatering, setIsWatering] = useState(false);
  const [farmerSide, setFarmerSide] = useState('left');
  const [gardenNotice, setGardenNotice] = useState('');

  useEffect(() => {
    localStorage.setItem(PLOTS_STORAGE_KEY, JSON.stringify(plots));
  }, [plots]);

  const handlePlotClick = (index) => {
    const clickedPlot = plots[index];

    if (clickedPlot.stage === 'harvest') {
      const harvestedCrop = clickedPlot.crop;

      setInventory((prev) => ({
        ...prev,
        [harvestedCrop]: prev[harvestedCrop] + 1,
      }));

      setPlots((prev) =>
        prev.map((plot, i) =>
          i === index ? { ...plot, crop: null, stage: 'empty', plantedAt: null } : plot
        )
      );
      return;
    }

    if (clickedPlot.stage === 'empty') {
      const unlocked = unlockedHerbs[selectedSeed] || unlockedFlowers[selectedSeed];
      if (!unlocked) return;

      if ((seeds[selectedSeed] || 0) <= 0) {
        setGardenNotice(`Out of ${CROPS[selectedSeed].label} seeds! Visit Buy Seeds.`);
        return;
      }

      setGardenNotice('');
      setSeeds((prev) => ({
        ...prev,
        [selectedSeed]: prev[selectedSeed] - 1,
      }));

      const column = index % 3;
      setFarmerSide(column === 0 ? 'left' : 'right');

      setPlots((prev) =>
        prev.map((plot, i) =>
          i === index
            ? { ...plot, crop: selectedSeed, stage: 'sprout', plantedAt: Date.now() }
            : plot
        )
      );
      setIsWatering(true);
    }
  };

  useEffect(() => {
    if (!gardenNotice) return;
    const noticeTimer = setTimeout(() => setGardenNotice(''), 2500);
    return () => clearTimeout(noticeTimer);
  }, [gardenNotice]);

  useEffect(() => {
    if (!isWatering) return;
    const timer = setTimeout(() => setIsWatering(false), 1200);
    return () => clearTimeout(timer);
  }, [isWatering]);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();

      setPlots((currentPlots) =>
        currentPlots.map((plot) => {
          if (plot.stage === 'empty' || plot.stage === 'harvest') return plot;

          const totalTime = CROPS[plot.crop].growTime;
          const elapsed = now - plot.plantedAt;

          if (elapsed >= totalTime) {
            return { ...plot, stage: 'harvest' };
          }
          if (elapsed >= totalTime / 2 && plot.stage === 'sprout') {
            return { ...plot, stage: 'middle' };
          }
          return plot;
        })
      );
    }, 500);

    return () => clearInterval(timer);
  }, []);

  let farmerImage = farmerGender === 'Male' ? maleFront : femaleFront;
  if (isWatering) {
    if (farmerGender === 'Male') {
      farmerImage = farmerSide === 'left' ? maleWaterRight : maleWaterLeft;
    } else {
      farmerImage = farmerSide === 'left' ? femaleWaterRight : femaleWaterLeft;
    }
  }

  return (
    <div className="gardenScreen">
      {gardenNotice && <div className="shopNotice">{gardenNotice}</div>}

      <div className={`gardenStage ${farmerSide === 'right' ? 'farmerOnRight' : ''}`}>
        <div className="farmerBox">
          <img src={farmerImage} alt="Farmer" className="farmerSprite" />
        </div>

        <div className="gardenGrid">
          {plots.map((plot, index) => (
            <div
              key={plot.id}
              className={`dirtPlot ${
                plot.stage === 'empty' || plot.stage === 'harvest' ? 'clickablePlot' : ''
              }`}
              onClick={() => handlePlotClick(index)}
            >
              {plot.stage !== 'empty' && (
                <img
                  src={CROPS[plot.crop][plot.stage]}
                  alt={plot.crop}
                  className={`cropSprite ${plot.stage === 'harvest' ? 'readyHover' : ''}`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="seedBar">
        <div className="seedGroup">
          <span className="seedGroupLabel">Herbs</span>
          <div className="seedGroupSlots">
            {HERB_KEYS.map((key) => {
              const unlocked = unlockedHerbs[key];
              const remainingSeeds = seeds[key] || 0;

              return (
                <button
                  key={key}
                  disabled={!unlocked}
                  onClick={() => setSelectedSeed(key)}
                  className={`seedSlot ${selectedSeed === key ? 'selectedSeed' : ''} ${
                    !unlocked ? 'lockedSeed' : ''
                  } ${unlocked && remainingSeeds === 0 ? 'emptySeedSlot' : ''}`}
                >
                  {unlocked && (
                    <span className="seedCountBadge">x{remainingSeeds}</span>
                  )}
                  <img src={CROPS[key].sell} alt={CROPS[key].label} className="seedIcon" />
                  <span>{unlocked ? CROPS[key].label : 'Locked'}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="seedDivider" />

        <div className="seedGroup">
          <span className="seedGroupLabel">Flowers</span>
          <div className="seedGroupSlots">
            {FLOWER_KEYS.map((key) => {
              const unlocked = unlockedFlowers[key];
              const remainingSeeds = seeds[key] || 0;

              return (
                <button
                  key={key}
                  disabled={!unlocked}
                  onClick={() => setSelectedSeed(key)}
                  className={`seedSlot ${selectedSeed === key ? 'selectedSeed' : ''} ${
                    !unlocked ? 'lockedSeed' : ''
                  } ${unlocked && remainingSeeds === 0 ? 'emptySeedSlot' : ''}`}
                >
                  {unlocked && (
                    <span className="seedCountBadge">x{remainingSeeds}</span>
                  )}
                  <img src={CROPS[key].sell} alt={CROPS[key].label} className="seedIcon" />
                  <span>{unlocked ? CROPS[key].label : 'Locked'}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Garden;