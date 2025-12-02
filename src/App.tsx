import React, { useState } from "react";
import "./App.css";
import GameBoard from "./components/GameBoard/GameBoard";
import Steps from "./components/Steps/Steps";
import ResetButton from "./components/ResetButton/ResetButton";

interface ItemType {
    hasItem: boolean;
    clicked: boolean;
}

const createItems = () => {
    const arr: ItemType[] = [];

    for (let i = 0; i < 36; i++) {
        arr.push({ hasItem: false, clicked: false });
    }

    const randomIndex = Math.floor(Math.random() * 36);
    arr[randomIndex].hasItem = true;

    return arr;
};

const App: React.FC = () => {
    const [items, setItems] = useState<ItemType[]>(createItems);
    const [attempts, setAttempts] = useState(0);

    const handleCellClick = (index: number) => {
        const copy = [...items];

        if (copy[index].clicked === true) {
            return;
        }

        copy[index].clicked = true;

        setItems(copy);
        setAttempts(attempts + 1);
    };

    const resetGame = () => {
        setItems(createItems());
        setAttempts(0);
    };

    return (
        <div className="app-container">
            <Steps attempts={attempts} />
            <GameBoard items={items} onCellClick={handleCellClick} />
            <ResetButton onReset={resetGame} />
        </div>
    );
};

export default App;
