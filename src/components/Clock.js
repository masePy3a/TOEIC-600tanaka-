import React, { useEffect, useState } from 'react';

const Clock = () => {
    const [time, setTime] = useState('');

    const updateTime = () => {
        const options = { timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit', second: '2-digit' };
        const currentTime = new Intl.DateTimeFormat('en-US', options).format(new Date());
        setTime(currentTime);
    };

    useEffect(() => {
        updateTime();
        const intervalId = setInterval(updateTime, 1000);
        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="clock-container">
            <div className="clock">{time}</div>
        </div>
    );
};

export default Clock;