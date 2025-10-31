const db = require('../../db');


function getInsights() {
const totalOpen = db.prepare("SELECT COUNT(*) AS c FROM tasks WHERE status = 'Open'").get().c;


// priority distribution across all tasks
const priorityRows = db.prepare(`SELECT priority, COUNT(*) AS c FROM tasks GROUP BY priority`).all();
const priorityDistribution = priorityRows.reduce((acc, r) => ({ ...acc, [r.priority]: r.c }), {});


// tasks due soon (within next 3 days)
const now = new Date();
const in3 = new Date(now);
in3.setDate(now.getDate() + 3);
const isoNow = now.toISOString().slice(0, 10);
const iso3 = in3.toISOString().slice(0, 10);


const dueSoonCount = db.prepare(`SELECT COUNT(*) AS c FROM tasks WHERE due_date BETWEEN ? AND ?`).get(isoNow, iso3).c;


// Rule-based summary
const totalOpenNonZero = totalOpen || 0;
let dominantPriority = 'Medium';
const totalByPriorities = (priorityDistribution.High || 0) + (priorityDistribution.Medium || 0) + (priorityDistribution.Low || 0);
if (totalByPriorities > 0) {
const highPct = (priorityDistribution.High || 0) / totalByPriorities;
const medPct = (priorityDistribution.Medium || 0) / totalByPriorities;
if (highPct >= 0.5) dominantPriority = 'High';
else if (medPct >= 0.5) dominantPriority = 'Medium';
else dominantPriority = 'Low';
}


let summary = `You have ${totalOpenNonZero} open task${totalOpenNonZero === 1 ? '' : 's'}.`;
if (dueSoonCount > 0) {
summary += ` ${dueSoonCount} ${dueSoonCount === 1 ? 'is' : 'are'} due within the next 3 days.`;
}
if (totalByPriorities > 0) {
summary += ` Most tasks are ${dominantPriority} priority.`;
}


return {
totalOpen: totalOpenNonZero,
priorityDistribution,
dueSoonCount,
summary,
};
}


module.exports = { getInsights };