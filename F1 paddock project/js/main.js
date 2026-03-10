/**
 * main.js
 * Application entry point for real-time F1 Dashboard
 */

import { fetchRealDrivers, getStandings, searchDrivers, drivers as activeDrivers } from './drivers.js';
import { getNextRace, calculateCountdown, fetchLiveTelemetry } from './raceData.js';
import * as UI from './uiController.js';
import { historicDrivers2021, historicRaceDetails2021, historicTelemetry2021 } from './legacy_data_2021.js';

// Application State
const state = {
    nextRaceDate: null,
    countdownInterval: null,
    telemetryInterval: null,
    stints: {}, // Store current stints
    useHistoric2021Data: false // Flag to toggle Abu Dhabi 2021 mode
};

/**
 * Initialize the application
 */
const initApp = async () => {
    try {
        console.log("Real-Time F1 Paddock Dashboard Initializing...");

        // 1. Initialize Theme & Navigation
        UI.initTheme();
        UI.initNavigation();

        // 2. Load Real Driver Data from API or Historic
        let driversToUse = [];
        let standings = [];

        if (state.useHistoric2021Data) {
            console.log("Loading Historic 2021 Abu Dhabi Grand Prix Data...");
            document.querySelector('.live-indicator').innerHTML = '<span class="dot" style="background: white"></span> ARCHIVED';
            document.querySelector('.live-indicator').style.color = "white";

            driversToUse = historicDrivers2021;
            standings = historicDrivers2021; // Already sorted
            state.stints = historicTelemetry2021.stints;
        } else {
            driversToUse = await fetchRealDrivers();
            standings = getStandings();
        }

        UI.renderStandings(standings, state.stints);
        UI.renderDriverCards(driversToUse);
        UI.populatePredictionDropdown(driversToUse);
        UI.initCircuitAnimation(driversToUse);

        // 3. Fetch Race Data
        let nextRace = null;
        if (state.useHistoric2021Data) {
            nextRace = historicRaceDetails2021;
            UI.updateTelemetry(historicTelemetry2021.laps, driversToUse);
        } else {
            nextRace = await getNextRace();
        }

        UI.updateRaceBanner(nextRace);
        state.nextRaceDate = nextRace.date;

        // 4. Start Countdown Interval (Every 1 second)
        state.countdownInterval = setInterval(() => {
            const timeInfo = calculateCountdown(state.nextRaceDate);
            UI.updateCountdown(timeInfo);
            if (timeInfo.isFinished) clearInterval(state.countdownInterval);
        }, 1000);

        // 5. Initial Telemetry & Stint Fetch
        if (!state.useHistoric2021Data) {
            const initialLive = await fetchLiveTelemetry();
            state.stints = initialLive.stints;
            UI.renderStandings(standings, state.stints); // Re-render with active tyres
            UI.updateTelemetry(initialLive.laps, driversToUse);
        }

        // 6. Start Live Polling for Telemetry (Every 30 seconds)
        // Fixed: apply search filter during polling & avoid rate limiting
        if (!state.useHistoric2021Data) {
            state.telemetryInterval = setInterval(async () => {
                console.log("Polling live telemetry...");
                const liveData = await fetchLiveTelemetry();
                if (liveData && liveData.stints) {
                    state.stints = liveData.stints;
                }

                // Re-render UI chunks safely, applying current search if exists
                const query = document.getElementById('driverSearchInput').value;
                let currentStandings = getStandings();
                if (query && query.trim() !== '') {
                    currentStandings = searchDrivers(query);
                }
                UI.renderStandings(currentStandings, state.stints);
                if (liveData && liveData.laps) {
                    UI.updateTelemetry(liveData.laps, activeDrivers);
                }
            }, 30000);
        }

    } catch (error) {
        console.error("Dashboard Initialization Failed:", error);
        document.getElementById('nextRaceName').textContent = "API Connection Failed";
        document.getElementById('nextRaceCircuit').textContent = "Ensure you are connected to the internet.";
    }
};

// Listen for custom search events from uiController
document.addEventListener('f1:search', (e) => {
    const query = e.detail.query;
    try {
        const sourceDrivers = state.useHistoric2021Data ? historicDrivers2021 : activeDrivers;
        const baseStandings = state.useHistoric2021Data ? historicDrivers2021 : getStandings();

        if (!query || query.trim() === '') {
            UI.renderStandings(baseStandings, state.stints);
            UI.renderDriverCards(sourceDrivers);
            return;
        }

        // Custom filter for historic if needed, else use active cache
        const filtered = state.useHistoric2021Data
            ? historicDrivers2021.filter(d => d.firstName.toLowerCase().includes(query.toLowerCase()) || d.lastName.toLowerCase().includes(query.toLowerCase()))
            : searchDrivers(query);

        UI.renderStandings(filtered, state.stints);
        UI.renderDriverCards(filtered);

    } catch (err) {
        console.error("Search failed", err);
    }
});

// Run Init on DOM Load
document.addEventListener('DOMContentLoaded', initApp);
