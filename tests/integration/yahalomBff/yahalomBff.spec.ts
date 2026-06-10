import { jsLogger } from '@map-colonies/js-logger';
import { describe, beforeEach, it, expect, beforeAll } from 'vitest';
import { trace } from '@opentelemetry/api';
import httpStatusCodes from 'http-status-codes';
import { createRequestSender, type RequestSender } from '@map-colonies/openapi-helpers/requestSender';
import type { paths, operations } from '@openapi';
import { getApp } from '@src/app';
import { SERVICES } from '@common/constants';
import { initConfig } from '@src/common/config';
import defaultConfig from '../../../config/default.json';

describe('yahalomBff', function () {
  let requestSender: RequestSender<paths, operations>;

  beforeAll(async function () {
    await initConfig(true);
  });

  beforeEach(async function () {
    const [app] = await getApp({
      override: [
        { token: SERVICES.LOGGER, provider: { useValue: await jsLogger({ enabled: false }) } },
        { token: SERVICES.TRACER, provider: { useValue: trace.getTracer('testTracer') } },
      ],
      useChild: true,
    });
    requestSender = await createRequestSender<paths, operations>('openapi3.yaml', app);
  });

  describe('Happy Path', function () {
    it('should return 200 status code and the yahalom configuration', async function () {
      const response = await requestSender.getYahalomConfiguration();

      expect(response.status).toBe(httpStatusCodes.OK);
      expect(response).toSatisfyApiSpec();

      const configuration = response.body as paths['/yahalomBff']['get']['responses'][200]['content']['application/json'];

      expect(configuration.MapsColoniesURL).toBe(defaultConfig.MapsColoniesURL);
      expect(configuration.MapsColoniesToken).toBe(defaultConfig.MapsColoniesToken);
      expect(configuration.TerrainsFolderPath).toBe(defaultConfig.TerrainsFolderPath);
      expect(configuration.WmsOrWmtsUrl).toBe(defaultConfig.WmsOrWmtsUrl);
      expect(configuration.StatusBarLabel).toBe(defaultConfig.StatusBarLabel);
      expect(configuration.DefaultAutoTogglingMethod).toBe(defaultConfig.DefaultAutoTogglingMethod);
      expect(configuration.PowerlinesPaths).toEqual(defaultConfig.PowerlinesPaths);
      expect(configuration.BundlesConfiguration).toEqual(defaultConfig.BundlesConfiguration);
      expect(configuration.TamarApiConfig).toEqual(defaultConfig.TamarApiConfig);
      expect(configuration.VectorIntelligenceConfigs).toEqual(defaultConfig.VectorIntelligenceConfigs);
      expect(configuration.TogglingMapClusters).toEqual(defaultConfig.TogglingMapClusters);
      expect(configuration.GeoMediaConfig).toEqual(defaultConfig.GeoMediaConfig);
      expect(configuration.ObstaclesLayerSettings).toEqual(defaultConfig.ObstaclesLayerSettings);
    });
  });

  describe('Sad Path - 4xx', function () {});

  describe('Bad Path - 5xx', function () {});
});
