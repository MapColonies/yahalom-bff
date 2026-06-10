/* eslint-disable */
// This file was auto-generated. Do not edit manually.
// To update, run the error generation script again.

import type { TypedRequestHandlers as ImportedTypedRequestHandlers } from '@map-colonies/openapi-helpers/typedRequestHandler';
export type paths = {
  '/yahalomBff': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** gets the Yahalom 3D client configuration */
    get: operations['getYahalomConfiguration'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
};
export type webhooks = Record<string, never>;
export type components = {
  schemas: {
    error: {
      message: string;
    };
    /** @description Yahalom 3D client configuration schema */
    yahalomConfiguration: {
      TerrainsFolderPath?: string;
      MapsColoniesURL?: string;
      MapsColoniesToken?: string;
      WmsOrWmtsUrl?: string;
      PowerlinesPaths?: components['schemas']['powerlinesPaths'];
      BundlesConfiguration?: components['schemas']['bundlesConfiguration'];
      MainMapsConfig?: components['schemas']['mainMapsConfig'];
      SetupPath?: string;
      ReleaseNotesImagePath?: string;
      AppVersionConfigPath?: string;
      AnalyticsFolderPath?: string;
      YahalomAnalyticsFolderPath?: string;
      MapsToPreInstallFolderPath?: string;
      ThumbnailsPath?: string;
      MinimapsPath?: string;
      SupportChatUrl?: string;
      TamarApiConfig?: components['schemas']['tamarApiConfig'];
      StatusBarLabel?: string;
      VectorIntelligenceConfigs?: components['schemas']['vectorIntelligenceConfig'][];
      PitchRtiZipPath?: string;
      AutoTilesetTogglingExclusionList?: string[];
      TogglingMapClusters?: components['schemas']['togglingMapCluster'][];
      /** @enum {string} */
      DefaultAutoTogglingMethod?: 'NoAutoToggling' | 'IndividualMaps' | 'Clusters';
      VectorApiWrappersConfiguration?: components['schemas']['vectorApiWrappersConfiguration'];
      SystemLogConfiguration?: components['schemas']['systemLogConfiguration'];
      PolygonParameters?: components['schemas']['polygonParameters'];
      LineParameters?: components['schemas']['lineParameters'];
      TextSizes?: components['schemas']['textSizes'];
      GeocodingConfig?: components['schemas']['geocodingConfig'];
      NominatimOsmConfig?: components['schemas']['nominatimOsmConfig'];
      GeoMediaConfig?: components['schemas']['geoMediaConfig'];
      EntityInfoConfiguration?: components['schemas']['entityInfoConfiguration'];
      ObstaclesLayerSettings?: components['schemas']['obstaclesLayerSettings'];
    };
    powerlinesPaths: {
      PathToSmall: string;
      PathToBig: string;
    };
    bundlesConfiguration: {
      PathToSpritesBundle: string;
    };
    mainMapsConfig: {
      TerrainUrl?: string;
      CatalogUrl?: string;
      Token?: string;
      MainMapsFilter?: string[];
      UseEllipsoidTerrain?: boolean;
      MaxCatalogRecords?: number;
      ExtraMaps?: components['schemas']['extraMap'][];
      MapsOrder?: string[];
      DefaultMap?: string;
      DefaultMiniMap?: string;
      DefaultLocalMap?: string;
      HiddenMaps?: string[];
      CompositeMaps?: components['schemas']['compositeMap'][];
    };
    extraMap: {
      Identifier: string;
      MenuName: string;
      MenuIcon: string;
      TilesetSource: string;
      TileUrlTemplate: string;
      Format: string;
      TileMatrixSetID: string;
      Style: string;
      UseGeographicProjection: boolean;
    };
    compositeMap: {
      Identifier: string;
      Name: string;
      Content: string[];
    };
    tamarApiConfig: {
      Enabled: boolean;
      BaseUrl: string;
    };
    vectorIntelligenceConfig: {
      GeoJsonFilePath: string;
      DataType: string;
    };
    togglingMapCluster: {
      Name: string;
      MapIds: string[];
    };
    vectorApiWrappersConfiguration: {
      IsMock?: boolean;
      ConsumingAppName?: string;
      OutforcesConfig?: components['schemas']['outforcesConfig'];
      TreeOfKnowledgeConfig?: components['schemas']['treeOfKnowledgeConfig'];
      AirForceConfig?: components['schemas']['airForceConfig'];
    };
    outforcesConfig: {
      ApiUrl: string;
      AuthenticationToken: string;
    };
    treeOfKnowledgeConfig: {
      TablesApiUrl: string;
      RequiredHeaders: {
        [key: string]: string;
      };
    };
    airForceConfig: {
      BaseUrl: string;
      ApiKey: string;
      RequiredHeaders: {
        [key: string]: string;
      };
    };
    systemLogConfiguration: {
      EnablePublishingAnalytics?: boolean;
      EnablePublishingTempAnalytics?: boolean;
      ApplicationUsageConfiguration?: components['schemas']['applicationUsageConfiguration'];
      LocationPublishConfiguration?: components['schemas']['locationPublishConfiguration'];
      PerformanceUsageConfiguration?: components['schemas']['performanceUsageConfiguration'];
    };
    applicationUsageConfiguration: {
      Enable?: boolean;
      IdleIntervalInSeconds?: number;
      IdleThresholdInSeconds?: number;
    };
    locationPublishConfiguration: {
      Enable?: boolean;
      LocationPublishIntervalInSeconds?: number;
    };
    performanceUsageConfiguration: {
      Enable?: boolean;
      PerformanceSampleIntervalInSeconds?: number;
    };
    polygonParameters: {
      PolygonVolumeBufferHeightInMeters?: number;
      PolygonElevationHeightInMeters?: number;
      MaxSegmentLength?: number;
      MaxHeightDifference?: number;
    };
    lineParameters: {
      LineElevationHeightInMeters?: number;
    };
    textSizes: {
      VeryThinSize?: number;
      ThinSize?: number;
      MediumSize?: number;
      ThickSize?: number;
      VeryThickSize?: number;
    };
    geocodingConfig: {
      GeocodingBaseUrl?: string;
      LocationSearchConfig?: components['schemas']['geocodingSearchConfig'];
      RouteSearchConfig?: components['schemas']['geocodingSearchConfig'];
      ItemSearchConfig?: components['schemas']['geocodingSearchConfig'];
      ControlGridSearchConfig?: components['schemas']['geocodingSearchConfig'];
      MgrsSearchConfig?: components['schemas']['geocodingSearchConfig'];
      FeedbackConfig?: components['schemas']['feedbackConfig'];
    };
    geocodingSearchConfig: {
      Enabled?: boolean;
      Path?: string;
      Limit?: number;
      DisableFuzziness?: boolean;
      MinSearchLetters?: number;
      MaxSearchLetters?: number;
    };
    feedbackConfig: {
      Enabled?: boolean;
      Path?: string;
      UserIdFormat?: string;
    };
    nominatimOsmConfig: {
      OSMBaseUrl?: string;
      Path?: string;
      MinSearchLetters?: number;
      MaxSearchLetters?: number;
      Limit?: number;
      AdditionalHeaders?: {
        [key: string]: string;
      };
      Enabled?: boolean;
      UseToken?: boolean;
    };
    geoMediaConfig: {
      Enabled?: boolean;
      Providers?: components['schemas']['geoMediaProvider'][];
    };
    geoMediaProvider: {
      Method: string;
      Url: string;
      Body?: {
        [key: string]: unknown;
      };
      ResponseMapping: {
        [key: string]: components['schemas']['geoMediaResponseMapping'];
      };
    };
    geoMediaResponseMapping: {
      Path?: string;
      Transform?: string;
      ItemMapping?: {
        [key: string]: components['schemas']['geoMediaFieldMapping'];
      };
    };
    geoMediaFieldMapping: {
      Path?: string;
    };
    entityInfoConfiguration: {
      SelectedProvider?: string;
      Wfs?: components['schemas']['entityInfoWfsConfig'];
      Mqs?: components['schemas']['entityInfoMqsConfig'];
      FieldDisplay?: {
        [key: string]: components['schemas']['entityFieldDisplay'];
      };
    };
    entityInfoWfsConfig: {
      BaseUrl?: string;
      Path?: string;
      Layers?: {
        [key: string]: components['schemas']['entityInfoWfsLayer'];
      };
    };
    entityInfoWfsLayer: {
      IsEnabled?: boolean;
      SearchRadiusMeters?: number;
      TypeName?: string;
    };
    entityInfoMqsConfig: {
      BaseUrl?: string;
      DataStoreName?: string;
      Layers?: {
        [key: string]: components['schemas']['entityInfoMqsLayer'];
      };
    };
    entityInfoMqsLayer: {
      IsEnabled?: boolean;
      SearchRadiusMeters?: number;
      LayerId?: number;
    };
    entityFieldDisplay: {
      ShowOnlyPinned?: boolean;
      HiddenFields?: string[];
      Fields?: components['schemas']['entityDisplayField'][];
    };
    entityDisplayField: {
      Key: string;
      Label: string;
      Pinned: boolean;
    };
    obstaclesLayerSettings: {
      Enabled?: boolean;
      Token?: string;
      BaseUrl?: string;
      Path?: string;
      TypeName?: string;
      PageSize?: number;
      SortBy?: string;
      ShowDistance?: number;
      MaxObstaclesCount?: number;
    };
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
};
export type $defs = Record<string, never>;
export interface operations {
  getYahalomConfiguration: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['yahalomConfiguration'];
        };
      };
      /** @description Bad Request */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['error'];
        };
      };
    };
  };
}
export type TypedRequestHandlers = ImportedTypedRequestHandlers<paths, operations>;
