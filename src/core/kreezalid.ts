import { FrontClient, type FrontOptions } from './front-client.ts';

export type KreezalidOptions = FrontOptions;

/** One client per marketplace, with a namespace per API. */
export class Kreezalid {
  readonly front: FrontClient;

  constructor(options: KreezalidOptions) {
    this.front = new FrontClient(options);
  }
}
