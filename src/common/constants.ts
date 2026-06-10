import { readPackageJsonSync } from '@map-colonies/read-pkg';
import type { threeDYahalomV1Type } from '@map-colonies/schemas';
import type { components } from '@openapi';

export const SERVICE_NAME = readPackageJsonSync().name ?? 'unknown_service';
export const DEFAULT_SERVER_PORT = 80;

export const IGNORED_OUTGOING_TRACE_ROUTES = [/^.*\/v1\/metrics.*$/];
export const IGNORED_INCOMING_TRACE_ROUTES = [/^.*\/docs.*$/];

/* eslint-disable @typescript-eslint/naming-convention */
export const SERVICES = {
  LOGGER: Symbol('Logger'),
  CONFIG: Symbol('Config'),
  TRACER: Symbol('Tracer'),
  METRICS: Symbol('METRICS'),
  HEALTH_CHECK: Symbol('HealthCheck'),
  CONNECTION_MANAGER: Symbol('ConnectionManager'),
  YAHALOM_BFF_REPOSITORY: Symbol('YahalomBffRepository'),
} satisfies Record<string, symbol>;
/* eslint-enable @typescript-eslint/naming-convention */

export type YahalomConfiguration = threeDYahalomV1Type;

export type YahalomConfigurationResponse = components['schemas']['yahalomConfiguration'];
