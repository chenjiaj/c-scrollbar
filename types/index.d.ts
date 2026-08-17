import { CScrollbar, ScrollbarProps, install } from './scrollbar.d';

export { CScrollbar, ScrollbarProps, install };

declare const plugin: {
  install: typeof install;
  CScrollbar: typeof CScrollbar;
};

export default plugin;
