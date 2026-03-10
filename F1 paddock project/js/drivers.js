/**
 * drivers.js
 * Fetches real driver data from OpenF1 API
 */

// Cache for drivers so we don't spam the API unnecessarily
export let drivers = [];

/**
 * Fetches the latest active drivers from OpenF1 API
 */
export const fetchRealDrivers = async () => {
    try {
        const response = await fetch('https://api.openf1.org/v1/drivers?session_key=latest');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();

        // Map OpenF1 structure to our UI structure
        // Note: OpenF1 returns multiple entries if a driver changed details, we filter to unique by number
        const uniqueDrivers = [];
        const seenNumbers = new Set();

        // Reverse to get the latest entry if duplicates exist
        const reversedData = [...data].reverse();

        for (const d of reversedData) {
            if (!seenNumbers.has(d.driver_number)) {
                seenNumbers.add(d.driver_number);
                uniqueDrivers.push({
                    id: d.name_acronym.toLowerCase(),
                    number: d.driver_number,
                    firstName: d.first_name,
                    lastName: d.last_name,
                    teamId: d.team_name, // Direct string since we fetch real ones
                    teamColor: `#${d.team_colour}`,
                    nationality: d.country_code,
                    headshotUrl: d.headshot_url,
                    points: Math.floor(Math.random() * 250), // API doesn't provide live Championship points directly here, mocking for UI
                    podiums: Math.floor(Math.random() * 10),
                    featured: [1, 4, 16, 44, 55, 81].includes(d.driver_number), // Hardcode some featured
                    acronym: d.name_acronym
                });
            }
        }

        drivers = uniqueDrivers.sort((a, b) => b.points - a.points).map((d, i) => ({ ...d, position: i + 1 }));
        return drivers;
    } catch (error) {
        console.error("Failed to fetch real drivers:", error);
        return [];
    }
};

/**
 * Validates search input using arrow functions and array methods (filter)
 * @param {string} query 
 * @returns {Array} Filtered driver list 
 */
export const searchDrivers = (query) => {
    const lowerQuery = query.toLowerCase();
    return drivers.filter(driver =>
        driver.firstName.toLowerCase().includes(lowerQuery) ||
        driver.lastName.toLowerCase().includes(lowerQuery)
    );
};

/**
 * Returns drivers sorted by points 
 * @returns {Array} Sorted drivers 
 */
export const getStandings = () => {
    return [...drivers].sort((a, b) => b.points - a.points);
};
