import React from "react";

interface StepsProps {
    attempts: number;
}

const Steps: React.FC<StepsProps> = ({ attempts }) => {
    return <div className="steps">Попытки: {attempts}</div>;
};

export default Steps;
