import { Router } from 'express';
import type { FactoryFunction } from 'tsyringe';
import { YahalomBffController } from '../controllers/yahalomBffController';

const yahalomBffRouterFactory: FactoryFunction<Router> = (dependencyContainer) => {
  const router = Router();
  const controller = dependencyContainer.resolve(YahalomBffController);

  router.get('/', controller.getConfigurations);

  return router;
};

export const YAHALOM_BFF_ROUTER_SYMBOL = Symbol('yahalomBffRouterFactory');

export { yahalomBffRouterFactory };
