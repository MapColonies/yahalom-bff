import type { Logger } from '@map-colonies/js-logger';
import httpStatus from 'http-status-codes';
import { injectable, inject } from 'tsyringe';
import type { TypedRequestHandlers } from '@openapi';
import { SERVICES } from '@common/constants';
import { LogContext } from '@common/interfaces';
import { YahalomBffManager } from '../models/yahalomBffManager';

@injectable()
export class YahalomBffController {
  private readonly logContext: LogContext;

  public constructor(
    @inject(SERVICES.LOGGER) private readonly logger: Logger,
    @inject(YahalomBffManager) private readonly manager: YahalomBffManager
  ) {
    this.logContext = { fileName: __filename, class: YahalomBffController.name };
  }

  public getConfigurations: TypedRequestHandlers['getYahalomConfiguration'] = (_req, res) => {
    const logContext = { ...this.logContext, function: this.getConfigurations.name };
    this.logger.debug({ msg: 'handling get yahalom configuration request', logContext });

    const allConfigurations = this.manager.getConfigurations();

    return res.status(httpStatus.OK).json(allConfigurations);
  };
}
