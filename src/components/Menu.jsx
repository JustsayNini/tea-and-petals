import { useState } from 'react';
import './Components.css';

const Menu = ({ setCurrentScreen, onResetGame }) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const handleResetClick = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    onResetGame();
    setConfirmReset(false);
  };

  return (
    <div className="GameMenu">
      <div className="menuFrame">
        <h1 className="menuTitle">TEA & PETALS</h1>
        <p className="menuSubtitle">Grow and sell!</p>
        <div className="menuActions">
          <button
            className="startBtn"
            onClick={() => setCurrentScreen('GARDEN')}
          >
            START
          </button>
          <button className="resetSaveBtn" onClick={handleResetClick}>
            {confirmReset ? 'CONFIRM RESET?' : 'RESET SAVE'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Menu;