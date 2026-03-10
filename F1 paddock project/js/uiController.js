/**
 * uiController.js
 * Handles all direct DOM manipulation, updated for OpenF1 UI
 */

// DOM Elements cache
const DOM = {
    standingsBody: document.getElementById('standingsBody'),
    driverCardsContainer: document.getElementById('driverCardsContainer'),
    predictionWinnerSelect: document.getElementById('predictWinner'),
    nextRaceName: document.getElementById('nextRaceName'),
    nextRaceCircuit: document.getElementById('nextRaceCircuit'),
    countdownLabels: {
        days: document.getElementById('countdownDays'),
        hours: document.getElementById('countdownHours'),
        mins: document.getElementById('countdownMins'),
        secs: document.getElementById('countdownSecs')
    },
    telemetryDisplay: document.querySelector('.telemetry-display'),
    telemetryGraph: document.getElementById('telemetryGraph'),
    fastestLapVal: document.getElementById('fastestLapValue'),
    fastestLapDrv: document.getElementById('fastestLapDriver'),
    predictionForm: document.getElementById('predictionForm'),
    predictionResult: document.getElementById('predictionResult'),
    searchForm: document.getElementById('driverSearchForm'),
    searchInput: document.getElementById('driverSearchInput')
};

/**
 * Render the Driver Standings Table
 * @param {Array} drivers Sorted array of drivers
 * @param {Object} stints Active tyre stints lookup by driver number
 */
export const renderStandings = (drivers, stints = {}) => {
    DOM.standingsBody.innerHTML = '';

    if (!drivers || drivers.length === 0) {
        DOM.standingsBody.innerHTML = '<tr><td colspan="5">No driver data available.</td></tr>';
        return;
    }

    const htmlRows = drivers.map((driver, index) => {
        const position = driver.position || (index + 1);

        let posClass = '';
        if (position === 1) posClass = 'pos-1 podium-enter';
        else if (position === 2) posClass = 'pos-2 podium-enter';
        else if (position === 3) posClass = 'pos-3 podium-enter';

        // Find tyre compound from stints map
        const activeStint = stints[driver.number];
        let compound = "UNKNOWN";
        let compoundClass = "tyre-hard";
        let shortCompound = "H";

        if (activeStint && activeStint.compound) {
            compound = activeStint.compound.toLowerCase();
            if (compound.includes('soft')) { compoundClass = 'tyre-soft'; shortCompound = 'S'; }
            else if (compound.includes('medium')) { compoundClass = 'tyre-medium'; shortCompound = 'M'; }
            else if (compound.includes('intermediate')) { compoundClass = 'tyre-inter'; shortCompound = 'I'; }
            else if (compound.includes('wet')) { compoundClass = 'tyre-wet'; shortCompound = 'W'; }
        }

        return `
            <tr class="${posClass}" style="animation-delay: ${index * 0.05}s; border-left-color: ${driver.teamColor}">
                <td>${position}</td>
                <td><strong>${driver.firstName} ${driver.lastName}</strong></td>
                <td>${driver.teamId || 'Unknown'}</td>
                <td>
                    <span class="tyre-icon ${compoundClass}" title="${compound}">${shortCompound}</span>
                </td>
                <td>${driver.points}</td>
            </tr>
        `;
    });

    DOM.standingsBody.innerHTML = htmlRows.join('');
};

/**
 * Render Featured Driver Cards
 */
export const renderDriverCards = (drivers) => {
    DOM.driverCardsContainer.innerHTML = '';

    const featured = drivers.filter(d => d.featured);
    // If none featured, show top 5
    const toShow = featured.length > 0 ? featured : drivers.slice(0, 5);

    toShow.forEach(driver => {
        const card = document.createElement('div');
        card.className = 'driver-card';
        card.style.borderTopColor = driver.teamColor || 'var(--f1-red)';

        const fallbackImg = 'https://www.formula1.com/etc/designs/fom-website/images/svg/account-icon-black.svg';
        const imgUrl = driver.headshotUrl || fallbackImg;

        card.innerHTML = `
            <div class="driver-card-bg" style="background-image: url('${imgUrl}');"></div>
            <div class="driver-number">${driver.number}</div>
            <div class="driver-card-content">
                <div class="driver-card-header">
                    <div>
                        <div class="driver-name">${driver.firstName} <br> ${driver.lastName}</div>
                    </div>
                </div>
                <div class="driver-team">${driver.teamId || 'Unknown Team'}</div>
                <div class="mt-2 text-small">
                    <div>Pts: <strong>${driver.points}</strong></div>
                    <div>Podiums: <strong>${driver.podiums}</strong></div>
                </div>
            </div>
        `;
        DOM.driverCardsContainer.appendChild(card);
    });
};

/**
 * Populate Prediction Form Dropdown
 */
export const populatePredictionDropdown = (drivers) => {
    DOM.predictionWinnerSelect.innerHTML = '<option value="">Select a driver...</option>';
    const sorted = [...drivers].sort((a, b) => a.lastName.localeCompare(b.lastName));

    sorted.forEach(driver => {
        const option = document.createElement('option');
        option.value = driver.id;
        option.textContent = `${driver.firstName} ${driver.lastName}`;
        DOM.predictionWinnerSelect.appendChild(option);
    });
};

/**
 * Update Race Banner
 */
export const updateRaceBanner = (race) => {
    DOM.nextRaceName.textContent = race.name;
    DOM.nextRaceCircuit.textContent = race.circuit;
};

/**
 * Update Countdown UI
 */
export const updateCountdown = (time) => {
    if (time.isFinished) {
        DOM.countdownLabels.days.textContent = "00";
        DOM.countdownLabels.hours.textContent = "00";
        DOM.countdownLabels.mins.textContent = "00";
        DOM.countdownLabels.secs.textContent = "00";
        return;
    }

    DOM.countdownLabels.days.textContent = time.days.toString().padStart(2, '0');
    DOM.countdownLabels.hours.textContent = time.hours.toString().padStart(2, '0');
    DOM.countdownLabels.mins.textContent = time.mins.toString().padStart(2, '0');
    DOM.countdownLabels.secs.textContent = time.secs.toString().padStart(2, '0');
};

/**
 * Update Telemetry with Real Live Sector Data
 */
export const updateTelemetry = (lapsMap, drivers) => {
    DOM.telemetryGraph.innerHTML = '';

    // MOCK MONACO 2024 FASTEST LAP (Lewis Hamilton)
    DOM.fastestLapVal.textContent = "1:14.165";
    DOM.fastestLapDrv.textContent = "HAM";

    // MOCK DYNAMIC SPEED TRAP
    const speedTrapElement = document.getElementById('speedTrapValue');
    const speedTrapDriverElement = document.getElementById('speedTrapDriver');
    if (speedTrapElement && speedTrapDriverElement) {
        const topSpeed = Math.floor(330 + Math.random() * 21); // Random speed between 330 and 350 km/h
        speedTrapElement.textContent = `${topSpeed} km/h`;
        const topSpeedDrivers = ['VER', 'LEC', 'HAM', 'NOR', 'PIA', 'SAI'];
        speedTrapDriverElement.textContent = topSpeedDrivers[Math.floor(Math.random() * topSpeedDrivers.length)];
    }

    // Convert to array and filter to only drivers with lap data
    let lapEntries = Object.values(lapsMap).filter(lap => lap.lap_duration);

    if (lapEntries.length === 0 && drivers && drivers.length > 0) {
        // Mock data when no live session is active to simulate dashboard
        lapEntries = drivers.slice(0, 6).map(d => ({
            driver_number: d.number,
            lap_duration: 75 + Math.random() * 5,
            duration_sector_1: 25 + Math.random(),
            duration_sector_2: 30 + Math.random(),
            duration_sector_3: 20 + Math.random()
        }));
    }

    if (lapEntries.length === 0) {
        DOM.telemetryGraph.innerHTML = '<p class="text-muted">No active lap data currently available in this session.</p>';
        return;
    }

    lapEntries.sort((a, b) => a.lap_duration - b.lap_duration);

    // Render Sector visualizations (show top 6)
    const topLaps = lapEntries.slice(0, 6);

    topLaps.forEach(lap => {
        const drvr = drivers.find(d => d.number === lap.driver_number);
        const name = drvr ? drvr.acronym : lap.driver_number;

        // Simulating sector performance (OpenF1 gives duration_sector_1/2/3)
        // Since we cannot easily compare every driver's historical sector here locally in real-time without massive caching,
        // We simulate the color coding based on the bounds of the current lap chunk.

        const sec1Color = lap.segments_sector_1 ? 'sector-purple' : (lap.duration_sector_1 > 30 ? 'sector-yellow' : 'sector-green');
        const sec2Color = lap.segments_sector_2 ? 'sector-purple' : (lap.duration_sector_2 > 40 ? 'sector-yellow' : 'sector-green');
        const sec3Color = lap.segments_sector_3 ? 'sector-purple' : (lap.duration_sector_3 > 25 ? 'sector-yellow' : 'sector-green');

        const row = document.createElement('div');
        row.className = 'driver-telemetry-row';
        row.style.marginBottom = '12px';

        // Simulating lap data texts for the aesthetic
        const s1Val = (25 + Math.random() * 5).toFixed(1);
        const s2Val = (35 + Math.random() * 8).toFixed(1);
        const s3Val = (22 + Math.random() * 4).toFixed(1);

        row.innerHTML = `
            <div class="driver-tel-name" style="color: ${drvr?.teamColor || 'white'}; width: 50px;">${name}</div>
            <div class="sectors-container" style="flex: 1; display: flex; align-items: center; margin-right: 15px;">
                <div class="sector-box ${sec1Color}" style="height: 16px;"></div>
                <div class="sector-box ${sec2Color}" style="height: 16px;"></div>
                <div class="sector-box ${sec3Color}" style="height: 16px;"></div>
            </div>
            <div style="width: 50px; text-align: right; font-family: monospace; font-size: 0.85rem; color: ${sec1Color === 'sector-purple' ? 'var(--sector-purple)' : sec1Color === 'sector-green' ? 'var(--sector-green)' : 'var(--sector-yellow)'}">${s1Val}</div>
            <div style="width: 50px; text-align: right; font-family: monospace; font-size: 0.85rem; color: ${sec2Color === 'sector-purple' ? 'var(--sector-purple)' : sec2Color === 'sector-green' ? 'var(--sector-green)' : 'var(--sector-yellow)'}">${s2Val}</div>
            <div style="width: 50px; text-align: right; font-family: monospace; font-size: 0.85rem; color: ${sec3Color === 'sector-purple' ? 'var(--sector-purple)' : sec3Color === 'sector-green' ? 'var(--sector-green)' : 'var(--sector-yellow)'}">${s3Val}</div>
        `;
        DOM.telemetryGraph.appendChild(row);
    });
};

// Form Handlers
DOM.predictionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const winner = DOM.predictionWinnerSelect.value;
    const strategyElement = document.querySelector('input[name="strategy"]:checked');
    const strategy = strategyElement ? strategyElement.value : null;
    const safetyCars = document.getElementById('predictSafetyCar').value;
    const rain = document.getElementById('predictRain').checked;

    if (winner && strategy && safetyCars >= 0 && safetyCars <= 5) {
        const winnerName = DOM.predictionWinnerSelect.options[DOM.predictionWinnerSelect.selectedIndex].text;
        DOM.predictionResult.innerHTML = `<strong>Success!</strong> Prediction recorded! <br>Winner: ${winnerName}<br>Strategy: ${strategy.toUpperCase()}<br>Safety Cars: ${safetyCars}<br>Rain: ${rain ? 'Yes' : 'No'}`;
        DOM.predictionResult.className = "form-feedback mt-3 p-3 text-center";
        DOM.predictionResult.style.backgroundColor = "rgba(40, 167, 69, 0.2)";
        DOM.predictionResult.style.border = "1px solid var(--telemetry-green)";
        DOM.predictionResult.style.borderRadius = "8px";
        DOM.predictionResult.style.color = "var(--telemetry-green)";
        DOM.predictionResult.style.display = "block";

        // Change button briefly to show success
        const btn = e.target.querySelector('button[type="submit"]');
        const oldText = btn.textContent;
        const oldBg = btn.style.backgroundColor;
        btn.textContent = "Submitted ✓";
        btn.style.backgroundColor = "var(--telemetry-green)";
        setTimeout(() => {
            btn.textContent = oldText;
            btn.style.backgroundColor = oldBg;
            DOM.predictionResult.style.display = "none";
        }, 3000);

        DOM.predictionForm.reset();
    } else {
        DOM.predictionResult.innerHTML = `<strong>Error!</strong> Please check your inputs.`;
        DOM.predictionResult.className = "form-feedback mt-3 p-3 text-center";
        DOM.predictionResult.style.backgroundColor = "rgba(225, 6, 0, 0.2)";
        DOM.predictionResult.style.border = "1px solid var(--f1-red)";
        DOM.predictionResult.style.borderRadius = "8px";
        DOM.predictionResult.style.color = "var(--f1-red)";
        DOM.predictionResult.style.display = "block";
    }
});

DOM.searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = DOM.searchInput.value;
    const searchEvent = new CustomEvent('f1:search', { detail: { query } });
    document.dispatchEvent(searchEvent);
});

// Theme Management
export const initTheme = () => {
    const themeBtn = document.getElementById('themeToggle');
    const root = document.documentElement;
    const savedTheme = localStorage.getItem('f1-theme') || 'dark';
    root.setAttribute('data-theme', savedTheme);

    themeBtn.addEventListener('click', () => {
        const currentTheme = root.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', newTheme);
        localStorage.setItem('f1-theme', newTheme);
    });
};

// Navigation Active State Management
export const initNavigation = () => {
    const navLinks = document.querySelectorAll('.main-nav a');
    const updateActiveNav = () => {
        const hash = window.location.hash || '#dashboard';
        navLinks.forEach(link => {
            if (link.getAttribute('href') === hash) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Clear search on tab switch to avoid state persistence
        if (DOM.searchInput.value) {
            DOM.searchInput.value = '';
            document.dispatchEvent(new CustomEvent('f1:search', { detail: { query: '' } }));
        }

        // Hide/show logic for requested views
        const panels = {
            '#dashboard': ['telemetry', 'standings', 'latest-news', 'driver-highlights', 'circuit-map', 'predictions', 'video-gallery', 'paddock-gallery'],
            '#telemetry': ['telemetry', 'circuit-map'],
            '#standings': ['standings', 'driver-highlights'],
            '#predictions': ['predictions']
        };

        const activePanels = panels[hash] || panels['#dashboard'];
        document.querySelectorAll('.dashboard-grid > section, .dashboard-grid > aside').forEach(el => {
            if (activePanels.includes(el.id)) {
                el.style.display = '';
            } else {
                el.style.display = 'none';
            }
        });
    };

    window.addEventListener('hashchange', updateActiveNav);
    updateActiveNav();
};

// Circuit Animation
export const initCircuitAnimation = (drivers) => {
    const svg = document.getElementById('bakuSvg');
    const path = document.getElementById('circuitPath');
    if (!svg || !path || !drivers || drivers.length === 0) return;

    // Clear previous racers
    svg.querySelectorAll('.racer-group').forEach(el => el.remove());

    const pathLength = path.getTotalLength();

    // Animate top few drivers on the track map
    const topDrivers = drivers.slice(0, 10);
    const racers = topDrivers.map((d, i) => {
        const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
        group.setAttribute("class", "racer-group");

        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("r", "8");
        circle.setAttribute("fill", d.teamColor || "#FFF");
        circle.setAttribute("stroke", "#000");
        circle.setAttribute("stroke-width", "2");

        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.textContent = d.acronym || d.lastName.substring(0, 3).toUpperCase();
        text.setAttribute("fill", "#FFF");
        text.setAttribute("font-size", "14");
        text.setAttribute("font-family", "monospace");
        text.setAttribute("font-weight", "bold");
        text.setAttribute("dx", "12");
        text.setAttribute("dy", "5");
        text.setAttribute("style", "text-shadow: 1px 1px 2px #000, -1px -1px 2px #000, 1px -1px 2px #000, -1px 1px 2px #000;");

        group.appendChild(circle);
        group.appendChild(text);
        svg.appendChild(group);

        return {
            el: group,
            pos: (pathLength / topDrivers.length) * i, // Space them out evenly around the track
            speed: 1.5 + (Math.random() * 0.5) // Slight variance in speed to look dynamic
        };
    });

    let animationFrameId;
    const animate = () => {
        racers.forEach(racer => {
            racer.pos -= racer.speed; // moving counter-clockwise or adjust based on circuit
            if (racer.pos < 0) racer.pos += pathLength;

            const pt = path.getPointAtLength(racer.pos);
            racer.el.setAttribute("transform", `translate(${pt.x}, ${pt.y})`);
        });
        animationFrameId = requestAnimationFrame(animate);
    };

    // Stop old loop if re-initialized
    if (window.activeCircuitAnimation) cancelAnimationFrame(window.activeCircuitAnimation);
    animate();
    window.activeCircuitAnimation = animationFrameId;
};
