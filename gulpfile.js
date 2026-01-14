'use strict';

const del = require('delete');
const gulp = require('gulp');
const path = require('path');


const paths = {
  html: {
    src: [ 'src/main/assets/html/*.html' ],
    dest: 'dist'
  }
};

function html() {
  return gulp.src(paths.html.src)
    .pipe(gulp.dest(paths.html.dest));
}


function clean() {
  return del(['dist/**'], { force: true });
}

exports.html = html;
exports.default = gulp.series(clean, exports.html);
