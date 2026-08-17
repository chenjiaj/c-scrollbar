import { App, DefineComponent } from 'vue';

export interface ScrollbarProps {
  width?: string;

  height?: string;

  maxHeight?: string;

  maxWidth?: string;

  trigger?: string;

  noresize?: boolean;

  direction?: string;

  vBarStyle?: Record<string, any>;

  hBarStyle?: Record<string, any>;

  vThumbStyle?: Record<string, any>;

  hThumbStyle?: Record<string, any>;
}

export declare const CScrollbar: DefineComponent<ScrollbarProps, {}, any>;

export declare function install(app: App): void;
