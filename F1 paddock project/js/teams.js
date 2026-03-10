/**
 * teams.js
 * Contains team (constructor) data and branding information.
 */

export const teams = [
    {
        id: "red_bull",
        name: "Red Bull Racing",
        color: "#3671C6",
        base: "Milton Keynes, United Kingdom",
        chassis: "RB20",
        powerUnit: "Honda RBPT"
    },
    {
        id: "mercedes",
        name: "Mercedes",
        color: "#27F4D2",
        base: "Brackley, United Kingdom",
        chassis: "W15",
        powerUnit: "Mercedes"
    },
    {
        id: "ferrari",
        name: "Ferrari",
        color: "#E80020",
        base: "Maranello, Italy",
        chassis: "SF-24",
        powerUnit: "Ferrari"
    },
    {
        id: "mclaren",
        name: "McLaren",
        color: "#FF8000",
        base: "Woking, United Kingdom",
        chassis: "MCL38",
        powerUnit: "Mercedes"
    },
    {
        id: "aston_martin",
        name: "Aston Martin",
        color: "#229971",
        base: "Silverstone, United Kingdom",
        chassis: "AMR24",
        powerUnit: "Mercedes"
    }
];

/**
 * Helper to get team by ID
 * @param {string} id 
 * @returns {object} Team object
 */
export const getTeamById = (id) => teams.find(team => team.id === id);
