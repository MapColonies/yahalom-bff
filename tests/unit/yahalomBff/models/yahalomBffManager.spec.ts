import { jsLogger } from '@map-colonies/js-logger';
import { describe, beforeEach, it, expect, vi } from 'vitest';
import type { ConfigType } from '@common/config';
import type { YahalomConfigurationResponse } from '@common/constants';
import { YahalomBffManager } from '@src/yahalomBff/models/yahalomBffManager';
import defaultConfig from '../../../../config/default.json';

const yahalomConfiguration = defaultConfig as YahalomConfigurationResponse;

describe('YahalomBffManager', function () {
  let manager: YahalomBffManager;
  let config: ConfigType;

  beforeEach(async function () {
    config = {
      getAll: vi.fn().mockReturnValue(yahalomConfiguration),
    } as unknown as ConfigType;

    manager = new YahalomBffManager(await jsLogger({ enabled: false }), config);
  });

  describe('Happy Path', function () {
    it('should return the full configuration from config.getAll', function () {
      const result = manager.getConfigurations();

      expect(config.getAll).toHaveBeenCalledOnce();
      expect(result).toEqual(yahalomConfiguration);
      expect(result.MapsColoniesURL).toBe(defaultConfig.MapsColoniesURL);
      expect(result.TerrainsFolderPath).toBe(defaultConfig.TerrainsFolderPath);
    });
  });

  describe('Sad Path - 4xx', function () {});

  describe('Bad Path - 5xx', function () {});
});
