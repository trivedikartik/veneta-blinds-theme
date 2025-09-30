const glob = require('glob');
const copyfiles = require('copyfiles');
const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const THEME_ASSETS_DEST = './assets';
const THEME_SNIPPETS_DEST = './snippets';

const REACT_JS_SRC = `./build/static/js`;
const REACT_CSS_SRC = `./build/static/css`;

const REACT_JS_FILES =
  '*.*.chunk.js|*.*.chunk.js.map|runtime-main.*.js|runtime-main.*.js.map';
const REACT_CSS_FILES = '*.*.chunk.css|*.*.chunk.css.map';

const SRC_JS = `${REACT_JS_SRC}/@(${REACT_JS_FILES})`;
const SRC_CSS = `${REACT_CSS_SRC}/@(${REACT_CSS_FILES})`;

const DEST_JS = `${THEME_ASSETS_DEST}/@(${REACT_JS_FILES})`;
const DEST_CSS = `${THEME_ASSETS_DEST}/@(${REACT_CSS_FILES})`;

const SCRIPTS_SNIPPET_DEST = `${THEME_SNIPPETS_DEST}/react-scripts.liquid`;
const STYLES_SNIPPET_DEST = `${THEME_SNIPPETS_DEST}/react-styles.liquid`;

const ReactAssets = (() => {
  let proceed = true;

  return {
    build() {
      const destFiles = ReactAssets.dest.getAll();
      const shouldDeleteOldFiles = destFiles.length > 0;
      if (shouldDeleteOldFiles) {
        ReactAssets.question(destFiles);
      } else {
        ReactAssets.copyFiles(destFiles);
      }
    },

    question(destFiles) {
      const question = `
        ${destFiles.length} files in ${THEME_ASSETS_DEST} will be removed:
        ${destFiles.map(getFileNameFromPath).join(', ')}
        OK to continue? (y/n)
      `;

      rl.question(question, answer => {
        const shouldRemoveFiles = answer.toLowerCase().trim() === 'y';
        if (shouldRemoveFiles) {
          ReactAssets.removeFiles(destFiles);
          ReactAssets.copyFiles();
        }
        rl.close();
      });
    },

    removeFiles(files) {
      console.log(`Removing ${files.length} files...`);
      try {
        files.forEach(path => {
          fs.unlinkSync(path);
        });
        console.log(`Successfully removed ${files.length} files.`);
      } catch (error) {
        console.log(`Failed to remove files.`);
        console.log(error);
        proceed = false;
      }
    },

    copyFiles() {
      if (!proceed) return;
      const files = ReactAssets.src.getAll();
      const destination = THEME_ASSETS_DEST;
      copyfiles([...files, destination], { error: true, up: true }, () => {
        console.log(
          `${files.length} files successfully copied to: ${destination}`,
        );
        console.log(files.map(getFileNameFromPath));

        ReactAssets.updateThemeFiles(files, THEME_SNIPPETS_DEST);
      });
    },

    updateThemeFiles(files) {
      const jsFileNames = [...files]
        .map(getFileNameFromPath)
        .filter(isJs)
        .sort(sortPaths);
      const cssFileNames = [...files].map(getFileNameFromPath).filter(isCss);
      const jsContent = jsFileNames.map(getScriptTag).join('\n');
      const cssContent = cssFileNames.map(getStylesheetTag).join('\n');
      if (jsFileNames.length > 0) {
        fs.writeFile(SCRIPTS_SNIPPET_DEST, jsContent, error => {
          if (error) return console.log(error);
          console.log(`Updated references in: ${SCRIPTS_SNIPPET_DEST}`);
        });
      }
      if (cssFileNames.length > 0) {
        fs.writeFile(STYLES_SNIPPET_DEST, cssContent, error => {
          if (error) return console.log(error);
          console.log(`Updated references in: ${STYLES_SNIPPET_DEST}`);
        });
      }
    },

    src: {
      getJs() {
        return glob.sync(SRC_JS);
      },

      getCss() {
        return glob.sync(SRC_CSS);
      },

      getAll() {
        return [...ReactAssets.src.getJs(), ...ReactAssets.src.getCss()];
      },
    },

    dest: {
      getJs() {
        return glob.sync(DEST_JS);
      },

      getCss() {
        return glob.sync(DEST_CSS);
      },

      getAll() {
        return [...ReactAssets.dest.getJs(), ...ReactAssets.dest.getCss()];
      },
    },
  };
})();

ReactAssets.build();

function isJs(fileName) {
  return fileName.match(/.js$/);
}

function isCss(fileName) {
  return fileName.match(/.css$/);
}

function sortPaths(file) {
  if (file.includes('runtime')) return -1;
  if (file.includes('main')) return 1;
  return 0;
}

function getFileNameFromPath(path) {
  const lastSlashIndex = path.lastIndexOf('/') + 1;
  return path.substring(lastSlashIndex);
}

function getScriptTag(file) {
  return `{{ '${file}' | asset_url | script_tag }}`;
}

function getStylesheetTag(file) {
  return `{{ '${file}' | asset_url | stylesheet_tag }}`;
}
