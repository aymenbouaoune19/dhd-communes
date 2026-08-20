'use strict';

const data = require('../data/wilayas.json');

const wilayas = data.wilayas;

function getWilayas() {
  return wilayas.map(({ code, nom }) => ({ code, nom }));
}

function getWilayaByCode(code) {
  if (code == null) return null;
  const target = String(code).padStart(2, '0');
  return wilayas.find((w) => w.code === target) || null;
}

function getCommunesByWilaya(code) {
  const wilaya = getWilayaByCode(code);
  return wilaya ? wilaya.communes.slice() : null;
}

function getAllCommunes() {
  const result = [];
  for (const w of wilayas) {
    for (const commune of w.communes) {
      result.push({ wilayaCode: w.code, wilayaNom: w.nom, commune });
    }
  }
  return result;
}

function searchWilaya(query) {
  if (!query) return [];
  const q = query.trim().toLowerCase();
  return wilayas
    .filter((w) => w.nom.toLowerCase().includes(q))
    .map(({ code, nom }) => ({ code, nom }));
}

function searchCommune(query) {
  if (!query) return [];
  const q = query.trim().toLowerCase();
  return getAllCommunes().filter((c) => c.commune.toLowerCase().includes(q));
}

module.exports = {
  wilayas,
  getWilayas,
  getWilayaByCode,
  getCommunesByWilaya,
  getAllCommunes,
  searchWilaya,
  searchCommune,
};

if (typeof window !== 'undefined') {
  window.DhdCommunes = module.exports;
}
