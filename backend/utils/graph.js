const graph = {
  Pune: { Mumbai: 150, Bangalore: 850 },
  Mumbai: { Pune: 150, Delhi: 1400 },
  Bangalore: { Pune: 850, Chennai: 350 },
  Chennai: { Bangalore: 350 },
  Delhi: { Mumbai: 1400 },
};

module.exports = graph;