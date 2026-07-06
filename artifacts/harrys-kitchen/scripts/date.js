/* date.js — Harry's Kitchen | Dynamic dates in footer */

(function () {
  'use strict';

  /* Current year */
  var yearEl = document.getElementById('currentyear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* Last modified date */
  var modEl = document.getElementById('lastModified');
  if (modEl) {
    modEl.textContent = 'Last Modified: ' + document.lastModified;
  }

})();
