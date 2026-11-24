import type {ComponentType, CSSProperties} from 'react';
interface FolderItem {title: string; description?: string}
interface FolderProps {
  items?: FolderItem[];
  label?: string;
  mode?: 'flap' | 'book';
  variant?: 'solid' | 'glass';
  color?: string;
  paperColor?: string;
  tabPosition?: 'left' | 'right';
  layout?: 'spread' | 'row' | 'stack';
  size?: number;
  openOn?: 'click' | 'hover';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onItemClick?: (item: FolderItem, index: number) => void;
  draggable?: boolean;
  zoomOnClick?: boolean;
  peek?: boolean;
  intro?: boolean;
  tilt?: number;
  bounce?: number;
  speed?: number;
  theme?: 'light' | 'dark';
  className?: string;
  style?: CSSProperties;
}
declare const Folder: ComponentType<FolderProps>;
export default Folder;
