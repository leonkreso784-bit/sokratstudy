// Jedan prekidač Liga živi u `js/igra.js` (`LIGE_UKLJUCENE`); testovi ga čitaju odande, ne drže kopiju.
// Ako redak nestane ili promijeni oblik, pada glasno umjesto da tiho preskoči testove.
const fs = require('fs');
const path = require('path');

const m = /^\s*var LIGE_UKLJUCENE = (true|false);/m.exec(fs.readFileSync(path.join(__dirname, '../../js/igra.js'), 'utf8'));
if (!m) throw new Error('js/igra.js: redak `var LIGE_UKLJUCENE = …;` nije nađen');

module.exports = {
  LIGE_UKLJUCENE: m[1] === 'true',
  RAZLOG: 'Lige skrivene 24.12., prekidač LIGE_UKLJUCENE'
};
