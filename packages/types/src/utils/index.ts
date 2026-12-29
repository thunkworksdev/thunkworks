import type { Thunkworks } from "../core";

export declare function createStaticFactory<Payload extends Thunkworks.FactoryPayload>(
  ui: Thunkworks.StaticRender<Payload>
): Thunkworks.StaticComponent<Payload>

export declare function createPolymorphicFactory<Payload extends Thunkworks.FactoryPayload>(
  ui: Thunkworks.PolymorphicRender<Payload>
): Thunkworks.PolymorphicComponent<Payload>

