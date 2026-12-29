import * as React from 'react';
import type { Thunkworks } from '@thunkworks/types';

export function createPolymorphicFactory<Payload extends Thunkworks.FactoryPayload>(
  ui: Thunkworks.PolymorphicRender<Payload>
) {
  return React.forwardRef(
    ui as React.ForwardRefRenderFunction<Payload['ref'], any>
  ) as unknown as Thunkworks.PolymorphicComponent<Payload>;
}
