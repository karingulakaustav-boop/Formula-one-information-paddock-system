/**
 * _legacy_data_2021.js
 * Contains the historical fixed data for the dramatic 2021 Abu Dhabi Grand Prix.
 */

// 1. Teams/Constructors (2021 Standings Final)
export const historicTeams2021 = [
    { id: "mercedes", name: "Mercedes", color: "#00D2BE", points: 613.5 },
    { id: "red_bull", name: "Red Bull Racing Honda", color: "#0600EF", points: 585.5 },
    { id: "ferrari", name: "Ferrari", color: "#DC0000", points: 323.5 },
    { id: "mclaren", name: "McLaren Mercedes", color: "#FF8700", points: 275 },
    { id: "alpine", name: "Alpine Renault", color: "#0090FF", points: 155 },
    { id: "alpha_tauri", name: "AlphaTauri Honda", color: "#2B4562", points: 142 },
    { id: "aston_martin", name: "Aston Martin Mercedes", color: "#006F62", points: 77 },
    { id: "williams", name: "Williams Mercedes", color: "#005AFF", points: 23 },
    { id: "alfa_romeo", name: "Alfa Romeo Racing Ferrari", color: "#900000", points: 13 },
    { id: "haas", name: "Haas Ferrari", color: "#FFFFFF", points: 0 }
];

// 2. Drivers (Final Standings After Abu Dhabi)
export const historicDrivers2021 = [
    { id: "verstappen", acronym: "VER", number: 33, firstName: "Max", lastName: "Verstappen", teamId: "Red Bull Racing Honda", teamColor: "#0600EF", nationality: "NED", points: 395.5, podiums: 18, featured: true },
    { id: "hamilton", acronym: "HAM", number: 44, firstName: "Lewis", lastName: "Hamilton", teamId: "Mercedes", teamColor: "#00D2BE", nationality: "GBR", points: 387.5, podiums: 17, featured: true },
    { id: "bottas", acronym: "BOT", number: 77, firstName: "Valtteri", lastName: "Bottas", teamId: "Mercedes", teamColor: "#00D2BE", nationality: "FIN", points: 226, podiums: 11, featured: false },
    { id: "perez", acronym: "PER", number: 11, firstName: "Sergio", lastName: "Perez", teamId: "Red Bull Racing Honda", teamColor: "#0600EF", nationality: "MEX", points: 190, podiums: 5, featured: true },
    { id: "sainz", acronym: "SAI", number: 55, firstName: "Carlos", lastName: "Sainz", teamId: "Ferrari", teamColor: "#DC0000", nationality: "ESP", points: 164.5, podiums: 4, featured: true },
    { id: "norris", acronym: "NOR", number: 4, firstName: "Lando", lastName: "Norris", teamId: "McLaren Mercedes", teamColor: "#FF8700", nationality: "GBR", points: 160, podiums: 4, featured: false },
    { id: "leclerc", acronym: "LEC", number: 16, firstName: "Charles", lastName: "Leclerc", teamId: "Ferrari", teamColor: "#DC0000", nationality: "MON", points: 159, podiums: 1, featured: false },
    { id: "ricciardo", acronym: "RIC", number: 3, firstName: "Daniel", lastName: "Ricciardo", teamId: "McLaren Mercedes", teamColor: "#FF8700", nationality: "AUS", points: 115, podiums: 1, featured: false },
    { id: "gasly", acronym: "GAS", number: 10, firstName: "Pierre", lastName: "Gasly", teamId: "AlphaTauri Honda", teamColor: "#2B4562", nationality: "FRA", points: 110, podiums: 1, featured: false },
    { id: "alonso", acronym: "ALO", number: 14, firstName: "Fernando", lastName: "Alonso", teamId: "Alpine Renault", teamColor: "#0090FF", nationality: "ESP", points: 81, podiums: 1, featured: false },
    { id: "ocon", acronym: "OCO", number: 31, firstName: "Esteban", lastName: "Ocon", teamId: "Alpine Renault", teamColor: "#0090FF", nationality: "FRA", points: 74, podiums: 1, featured: false },
    { id: "vettel", acronym: "VET", number: 5, firstName: "Sebastian", lastName: "Vettel", teamId: "Aston Martin Mercedes", teamColor: "#006F62", nationality: "GER", points: 43, podiums: 1, featured: false },
    { id: "stroll", acronym: "STR", number: 18, firstName: "Lance", lastName: "Stroll", teamId: "Aston Martin Mercedes", teamColor: "#006F62", nationality: "CAN", points: 34, podiums: 0, featured: false },
    { id: "tsunoda", acronym: "TSU", number: 22, firstName: "Yuki", lastName: "Tsunoda", teamId: "AlphaTauri Honda", teamColor: "#2B4562", nationality: "JPN", points: 32, podiums: 0, featured: false },
    { id: "russell", acronym: "RUS", number: 63, firstName: "George", lastName: "Russell", teamId: "Williams Mercedes", teamColor: "#005AFF", nationality: "GBR", points: 16, podiums: 1, featured: false },
    { id: "raikkonen", acronym: "RAI", number: 7, firstName: "Kimi", lastName: "Räikkönen", teamId: "Alfa Romeo Racing Ferrari", teamColor: "#900000", nationality: "FIN", points: 10, podiums: 0, featured: false },
    { id: "latifi", acronym: "LAT", number: 6, firstName: "Nicholas", lastName: "Latifi", teamId: "Williams Mercedes", teamColor: "#005AFF", nationality: "CAN", points: 7, podiums: 0, featured: false },
    { id: "giovinazzi", acronym: "GIO", number: 99, firstName: "Antonio", lastName: "Giovinazzi", teamId: "Alfa Romeo Racing Ferrari", teamColor: "#900000", nationality: "ITA", points: 3, podiums: 0, featured: false },
    { id: "schumacher", acronym: "MSC", number: 47, firstName: "Mick", lastName: "Schumacher", teamId: "Haas Ferrari", teamColor: "#FFFFFF", nationality: "GER", points: 0, podiums: 0, featured: false },
    { id: "mazepin", acronym: "MAZ", number: 9, firstName: "Nikita", lastName: "Mazepin", teamId: "Haas Ferrari", teamColor: "#FFFFFF", nationality: "RAF", points: 0, podiums: 0, featured: false }
].map((driver, index) => ({ ...driver, position: index + 1 }));

// 3. Simulated Final Lap Telemetry (Lap 58 overview)
export const historicTelemetry2021 = {
    // We mock lap entries for the UI format
    laps: {
        33: { driver_number: 33, lap_duration: 86.852, duration_sector_1: 28.1, duration_sector_2: 32.5, duration_sector_3: 26.252, segments_sector_1: true, segments_sector_2: true, segments_sector_3: true }, // Max overtakes
        44: { driver_number: 44, lap_duration: 88.541, duration_sector_1: 28.5, duration_sector_2: 33.1, duration_sector_3: 26.941, segments_sector_1: false, segments_sector_2: false, segments_sector_3: false },
        55: { driver_number: 55, lap_duration: 89.122, duration_sector_1: 29.1, duration_sector_2: 33.5, duration_sector_3: 26.522, segments_sector_1: false, segments_sector_2: false, segments_sector_3: false },
        22: { driver_number: 22, lap_duration: 88.941, duration_sector_1: 29.0, duration_sector_2: 33.4, duration_sector_3: 26.541, segments_sector_1: false, segments_sector_2: false, segments_sector_3: false }
    },
    stints: {
        33: { driver_number: 33, compound: "Soft", stint_number: 4 }, // Pitted under SC
        44: { driver_number: 44, compound: "Hard", stint_number: 2 }, // Stayed out under SC
        55: { driver_number: 55, compound: "Hard", stint_number: 2 },
        22: { driver_number: 22, compound: "Soft", stint_number: 3 }
    }
};

export const historicRaceDetails2021 = {
    id: "abudhabi2021",
    name: "2021 Abu Dhabi Grand Prix",
    circuit: "Yas Marina Circuit",
    date: "2021-12-12T13:00:00Z", // Past date, will show 00:00:00 countdown
    completed: true,
    historicalMode: true // Flag to tell UI to show "ARCHIVED/HISTORIC"
};
