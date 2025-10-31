
import React, { useState } from 'react';

const Hero: React.FC = () => {
    const today = new Date().toISOString().split('T')[0];
    const tomorrowDate = new Date();
    tomorrowDate.setDate(tomorrowDate.getDate() + 1);
    const tomorrow = tomorrowDate.toISOString().split('T')[0];

    const [checkIn, setCheckIn] = useState(today);
    const [checkOut, setCheckOut] = useState(tomorrow);
    const [adults, setAdults] = useState(2);
    const [children, setChildren] = useState(0);

    const handleCheckInChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newCheckInDate = e.target.value;
        setCheckIn(newCheckInDate);
        // Ensure check-out is after check-in
        if (newCheckInDate >= checkOut) {
            const nextDay = new Date(newCheckInDate);
            nextDay.setDate(nextDay.getDate() + 2);
            setCheckOut(nextDay.toISOString().split('T')[0]);
        }
    };
    
    return (
        <section className="relative h-[80vh] min-h-[500px] bg-cover bg-center flex items-center justify-center text-white" style={{ backgroundImage: "url('https://picsum.photos/seed/resort/1920/1080')" }}>
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative z-10 text-center px-4">
                <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">Welcome to Hotel HR</h1>
                <p className="text-lg md:text-2xl mb-8 drop-shadow-md">Book your stay and enjoy Luxury redefined at the most affordable price.</p>
                
                <div className="bg-white/20 backdrop-blur-md p-4 md:p-6 rounded-lg shadow-2xl max-w-4xl mx-auto">
                    <form className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                        <div className="flex flex-col text-left">
                            <label htmlFor="check-in" className="text-sm font-semibold mb-1">Check-in</label>
                            <input type="date" id="check-in" value={checkIn} min={today} onChange={handleCheckInChange} className="p-3 rounded-md text-gray-800 border-2 border-transparent focus:border-yellow-500 focus:ring-0" />
                        </div>
                        <div className="flex flex-col text-left">
                            <label htmlFor="check-out" className="text-sm font-semibold mb-1">Check-out</label>
                            <input type="date" id="check-out" value={checkOut} min={checkIn} onChange={e => setCheckOut(e.target.value)} className="p-3 rounded-md text-gray-800 border-2 border-transparent focus:border-yellow-500 focus:ring-0" />
                        </div>
                        <div className="flex flex-col text-left">
                            <label htmlFor="adults" className="text-sm font-semibold mb-1">Adults</label>
                            <input type="number" id="adults" min="1" value={adults} onChange={e => setAdults(parseInt(e.target.value))} className="p-3 rounded-md text-gray-800 border-2 border-transparent focus:border-yellow-500 focus:ring-0" />
                        </div>
                        <div className="flex flex-col text-left">
                            <label htmlFor="children" className="text-sm font-semibold mb-1">Children</label>
                            <input type="number" id="children" min="0" value={children} onChange={e => setChildren(parseInt(e.target.value))} className="p-3 rounded-md text-gray-800 border-2 border-transparent focus:border-yellow-500 focus:ring-0" />
                        </div>
                        <button type="submit" className="bg-yellow-600 text-white font-bold p-3 rounded-md hover:bg-yellow-700 transition-colors w-full h-full text-lg shadow-lg col-span-1">
                            Check Availability
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Hero;
