import React from "react";
import Slot from "../Slot/Slot.tsx";

interface GameBoardProps {
    items: { hasItem: boolean; clicked: boolean }[];
    onCellClick: (index: number) => void;
}

const GameBoard: React.FC<GameBoardProps> = (props) => {
    return (
        <div className="game-board">
            {props.items.map((item, index) => (
                <Slot
                    key={index}
                    clicked={item.clicked}
                    hasItem={item.hasItem}
                    onClick={() => props.onCellClick(index)}
                />
            ))}
        </div>
    );
};

export default GameBoard;
