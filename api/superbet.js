module.exports = async (req,res)=>{
res.setHeader('Content-Type','application/json');

const sample = [
 {home:'Charlotte Hornets (MARINE)',away:'Dallas Mavericks (UNDERRATED)',odd:1.72,line:51.5,projection:66,edge:14.5,pace:'EXPLOSIVO'},
 {home:'Boston Celtics (FLASH)',away:'Miami Heat (KING)',odd:1.81,line:52.5,projection:69,edge:16.5,pace:'ALTO'}
];

const games = sample.filter(g =>
 g.odd >= 1.55 &&
 g.odd <= 1.89 &&
 g.edge >= 10
);

res.end(JSON.stringify({
 connected:true,
 strategy:'pace-sniper-v13',
 games
}));
}
