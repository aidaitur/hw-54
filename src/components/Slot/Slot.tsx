import React from "react";

interface SlotProps {
    clicked: boolean;
    hasItem: boolean;
    onClick: () => void;
}

const Slot: React.FC<SlotProps> = (props) => {
    let content = "";

    if (props.clicked === true && props.hasItem === true) {
        content = "O";
    }

    let className = "slot";

    if (props.clicked === true) {
        className = "slot opened";
    }

    return (
        <div className={className} onClick={props.onClick}>
            {content}
        </div>
    );
};

export default Slot;
