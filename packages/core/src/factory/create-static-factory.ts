import * as React from 'react';
import type { Thunkworks } from '@thunkworks/types';

export function createStaticFactory<Payload extends Thunkworks.FactoryPayload>(
  ui: Thunkworks.StaticRender<Payload>
) {
  return React.forwardRef(
    ui as React.ForwardRefRenderFunction<Payload['ref'], any>
  ) as unknown as Thunkworks.StaticComponent<Payload>;
}
