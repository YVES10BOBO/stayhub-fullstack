import type React from 'react';

declare module 'react-window' {
  export interface ListChildComponentProps {
    index: number;
    style: React.CSSProperties;
    data?: unknown;
    isScrolling?: boolean;
  }

  export interface FixedSizeListProps {
    children: (props: ListChildComponentProps) => React.ReactNode;
    height: number;
    itemCount: number;
    itemSize: number;
    width: number | string;
    style?: React.CSSProperties;
    className?: string;
    onScroll?: (params: { scrollDirection: string; scrollOffset: number; scrollUpdateWasRequested: boolean }) => void;
    overscanCount?: number;
    useIsScrolling?: boolean;
  }

  export class FixedSizeList extends React.Component<FixedSizeListProps> {}

  export interface FixedSizeGridProps {
    children: (props: { columnIndex: number; rowIndex: number; style: React.CSSProperties }) => React.ReactNode;
    columnCount: number;
    columnWidth: number;
    height: number;
    rowCount: number;
    rowHeight: number;
    width: number;
  }

  export class FixedSizeGrid extends React.Component<FixedSizeGridProps> {}
}
