import type { Logger } from '@map-colonies/js-logger';
import { inject, injectable } from 'tsyringe';
import type { ConfigType } from '@common/config';
import { LogContext } from '@common/interfaces';
import { SERVICES, type YahalomConfigurationResponse } from '@common/constants';

@injectable()
export class YahalomBffManager {
  private readonly logContext: LogContext;

  public constructor(
    @inject(SERVICES.LOGGER) private readonly logger: Logger,
    @inject(SERVICES.CONFIG) private readonly config: ConfigType
  ) {
    this.logContext = { fileName: __filename, class: YahalomBffManager.name };
  }

  public getConfigurations(): YahalomConfigurationResponse {
    const logContext = { ...this.logContext, function: this.getConfigurations.name };
    this.logger.info({ msg: 'getting yahalom configurations', logContext });

    return this.config.getAll();
  }
}
