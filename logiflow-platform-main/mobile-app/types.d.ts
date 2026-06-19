declare module 'expo-linear-gradient' {
  import * as React from 'react';

  export interface LinearGradientProps {
    colors: string[];
    start?: { x: number; y: number } | [number, number] | null;
    end?: { x: number; y: number } | [number, number] | null;
    locations?: number[] | null;
    style?: any;
    children?: React.ReactNode;
  }

  export class LinearGradient extends React.Component<LinearGradientProps> {}
}
