// Windows only: an editor or terminal may start Node with a lowercase drive letter
// (d:\...). Storybook's Vite builder compares paths case-sensitively, so its story
// map then gets the wrong keys and no story loads ("importers[path] is not a
// function"). Uppercase the drive letter before the builder reads the cwd.
if (process.platform === 'win32') {
  const cwd = process.cwd();
  const normalized = cwd.replace(/^[a-z]:/, (drive) => drive.toUpperCase());
  if (normalized !== cwd) process.chdir(normalized);
}
