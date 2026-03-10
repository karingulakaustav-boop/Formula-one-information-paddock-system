/**
 * raceData.js
 * Handles fetching race schedule, countdown logic, and live telemetry from OpenF1.
 */

// Simulated next race (API /sessions doesn't give future countdowns cleanly without session_key=latest which implies active weekend)
export const getNextRace = async () => {
    // If it's a race weekend, we could get details from /sessions?session_key=latest
    try {
        const response = await fetch('https://api.openf1.org/v1/sessions?session_key=latest');
        if (!response.ok) throw new Error("Failed to fetch session");
        const data = await response.json();

        if (data.length > 0) {
            const session = data[0];
            return {
                id: session.session_key,
                name: `${session.meeting_name || session.location || 'F1 Event'} - ${session.session_name}`,
                circuit: session.circuit_short_name,
                // Make date mock 1 hr in future if session is active, else original mock
                date: new Date(new Date().getTime() + 1000 * 60 * 60).toISOString(),
                completed: false
            };
        }
    } catch (err) {
        console.warn("Falling back to simulated next race", err);
    }

    // Fallback simple mock
    return {
        id: "mock",
        name: "Unknown Grand Prix",
        circuit: "Circuit Unknown",
        date: new Date(new Date().getTime() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        completed: false
    };
};

/**
 * Calculates countdown between now and target date
 * @param {string} dateString ISO Datestring
 * @returns {object} Object with days, hours, mins, secs
 */
export const calculateCountdown = (dateString) => {
    const target = new Date(dateString).getTime();
    const now = new Date().getTime();
    const distance = target - now;

    // Hexadecimal example used in calculations (0x3E8 = 1000)
    const msInSec = 0x3E8;

    if (distance < 0) {
        return { days: 0, hours: 0, mins: 0, secs: 0, isFinished: true };
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((distance % (1000 * 60)) / msInSec);

    return { days, hours, mins, secs, isFinished: false };
};

/**
 * Fetch Live Telemetry Data (Latest laps and active tyre stints)
 */
export const fetchLiveTelemetry = async () => {
    try {
        // Fetch last 100 laps roughly to get the most recent for each driver without downloading huge payload
        const lapRes = await fetch('https://api.openf1.org/v1/laps?session_key=latest');
        // Fetch active stints
        const stintRes = await fetch('https://api.openf1.org/v1/stints?session_key=latest');

        const laps = await lapRes.json();
        const stints = await stintRes.json();

        if (!Array.isArray(laps) || !Array.isArray(stints)) {
            console.warn("API rate limit or invalid data structure detected for telemetry.");
            return { laps: {}, stints: {} };
        }

        // Process Laps: Get the latest lap for each driver
        const latestLaps = {};
        for (let i = laps.length - 1; i >= 0; i--) {
            const lap = laps[i];
            if (!latestLaps[lap.driver_number]) {
                latestLaps[lap.driver_number] = lap;
            }
        }

        // Process Stints: Get the latest stint (highest stint_number) for each driver
        const currentStints = {};
        for (const stint of stints) {
            const driverNo = stint.driver_number;
            if (!currentStints[driverNo] || currentStints[driverNo].stint_number < stint.stint_number) {
                currentStints[driverNo] = stint;
            }
        }

        return {
            laps: latestLaps,
            stints: currentStints
        };

    } catch (err) {
        console.error("Live telemetry sync failed:", err);
        return { laps: {}, stints: {} };
    }
}
