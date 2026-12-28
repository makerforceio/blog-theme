module.exports = function(grunt) {
  grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),
    sass: {
      dist: {
        options: {
          implementation: require('sass'),
          outputStyle: 'compressed',
          sourceMap: true
        },
        files: {
          'assets/css/style.css': 'assets/sass/style.scss'
        }
      }
    },
    watch: {
      css: {
        files: 'assets/sass/**/*',
        tasks: ['sass']
      }
    }
  });
  grunt.loadNpmTasks('grunt-sass');
  grunt.loadNpmTasks('grunt-contrib-watch');
  grunt.registerTask('default', ['sass']);
}
