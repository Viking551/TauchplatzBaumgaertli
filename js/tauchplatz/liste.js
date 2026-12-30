/* Liste der Entdeckungen */
const spots = [];
const spot = (id, t, x, y, z, r) => spots.push({ id, t, p: V3(x, y, z), r });
