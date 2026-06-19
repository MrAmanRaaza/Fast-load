/* eslint-disable */
import * as Router from 'expo-router';

export * from 'expo-router';

declare module 'expo-router' {
  export namespace ExpoRouter {
    export interface __routes<T extends string = string> extends Record<string, unknown> {
      StaticRoutes: `/` | `/_sitemap` | `/driver` | `/driver/` | `/driver/navigate` | `/driver/profile` | `/driver/trips` | `/driver/wallet` | `/portal-select` | `/shipper` | `/shipper/` | `/shipper/book` | `/shipper/invoices` | `/shipper/profile` | `/shipper/tracking`;
      DynamicRoutes: never;
      DynamicRouteTemplate: never;
    }
  }
}
