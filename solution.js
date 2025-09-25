const fs = require("fs");

// Load data from JSON files
const events = JSON.parse(fs.readFileSync("./event_details.json", "utf8"));
const references = JSON.parse(fs.readFileSync("./references.json", "utf8"));

// ----- TASK 1 -----
function countColorsForMonth(events, year, month) {
    // Assuming color values are always one of RED, GREEN, BLUE
    const counts = { RED: 0, GREEN: 0, BLUE: 0 };
    events.forEach(event => {
        const d = new Date(event.date);
        if (d.getFullYear() === year && d.getMonth() + 1 === month) {
            counts[event.color] = (counts[event.color] || 0) + 1;
        }
    });
  return counts;
}
// count for June 2024 (month = 6)
const june2024 = countColorsForMonth(events, 2024, 6);
// count for March 2025 (month = 3)
const march2025 = countColorsForMonth(events, 2025, 3);

// ----- TASK 2 -----
// Join to have one array with event details and reference names
function joinEventsWithReferences(events, refs) {
  const refByIdA = new Map(refs.filter(r => r.id_a).map(r => [r.id_a, r.name]));
  const refByIdB = new Map(refs.filter(r => r.id_b).map(r => [r.id_b, r.name]));

  return events.map(e => {
    let refNames = []; // Use array for names field since one event can have both id_a and id_b matches

    if (e.id_a && refByIdA.has(e.id_a)) {
      refNames.push(refByIdA.get(e.id_a));
    }
    if (e.id_b && refByIdB.has(e.id_b)) {
      refNames.push(refByIdB.get(e.id_b));
    }

     // Only keep events with at least one matching reference
    return refNames.length > 0 ? { ...e, ref_names: refNames } : null;
  }).filter(Boolean);
}

// Get sum of values for events
function sumEventsValues(events) {
    return events.reduce((sum, event) => sum + event.value, 0);
}

function earliestDateAndMinValue(events) {
  // --- Earliest date ---
  const minDate = events.reduce((min, e) =>
    new Date(e.date) < min ? new Date(e.date) : min
  , new Date(events[0].date));

  const earliestEvents = events.filter(e => new Date(e.date).getTime() === minDate.getTime());
  const earliestNames = earliestEvents.flatMap(e => e.ref_names);
  const earliestName = earliestNames.sort()[0];

  // --- Minimum value ---
  const minVal = events.reduce((min, e) => e.value < min ? e.value : min, events[0].value);

  const minValEvents = events.filter(e => e.value === minVal);
  const minValNames = minValEvents.flatMap(e => e.ref_names);
  const minName = minValNames.sort()[0];

  return {
    earliest_date_name: earliestName,
    min_value_name: minName
  };
}

// Join events with references to get names for events
const joinedEvents = joinEventsWithReferences(events, references);
// 1a.
const totalValue = sumEventsValues(joinedEvents);
// 1b.
const { earliest_date_name, min_value_name } = earliestDateAndMinValue(joinedEvents);
// 1c.
const eventsOverThreshold = joinedEvents.filter(e => e.value > 25);
const namesArray = eventsOverThreshold.flatMap(e => e.ref_names); // collect all reference names into a single array

// Final solution object
const solution = {
    "task1": {
        "color_freq_2024_06": june2024,
        "color_freq_2025_03": march2025
    },
    "task2": {
        "sum_value": totalValue,
        "earliest_date_name": earliest_date_name,
        "min_value_name": min_value_name,
        "high_value_names": namesArray
    }
}
console.log(JSON.stringify(solution, null, 2));


