import gulp, { parallel } from 'gulp'
import autoprefixer from 'gulp-autoprefixer'
import plumber from 'gulp-plumber'
import gulpSass from 'gulp-sass'
import * as sass from 'sass'
import concat from 'gulp-concat'
import uglify from 'gulp-uglify'
import browserSync from 'browser-sync'


const { src, dest, watch } = gulp;
const scss = gulpSass(sass);

function styles() {
  return src('app/scss/style.scss')
    .pipe(plumber({
      errorHandler: function (err) {
        console.error(`Ошибка: ${err.message}`);
        this.emit('end');
      }
    }))
    .pipe(scss({ outputStyle: 'compressed' }))
    .pipe(concat('style.min.css'))
    .pipe(autoprefixer({ overrideBrowserslist: ['last 10 versions'], grid: true }))
    .pipe(dest('app/css'))
    .pipe(browserSync.stream())
}


function scripts(){
   return src([
      'node_modules/jquery/dist/jquery.js',
      'app/js/main.js'
   ])
   .pipe(concat('main.min.js'))
   .pipe(uglify())
   .pipe(dest('app/js/'))
   .pipe(browserSync.stream())
}


function browsersync(){
   browserSync.init({
      server: 'app/'
   })
}


function build(){
   return src([
      'app/**/*.html',
      'app/css/style.min.css',
      'app/js/main.min.js'
   ], {base: 'app'})
   .pipe(dest('dist'))
}


function watching(){
   watch(['app/scss/**/*.scss'], styles)
   watch(['app/js/**/*.js', '!app/js/main.min.js'], scripts)
   watch(['app/**/*.html']).on('change', browserSync.reload)
}


export { styles, scripts, watching, browsersync, build }
export default parallel(styles, scripts, browsersync, watching)